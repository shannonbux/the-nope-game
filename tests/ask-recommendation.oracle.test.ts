/**
 * This oracle owns the ask-strength quiz's promise: valid yes/no answers lead
 * to the appropriate point on its ten-level response scale. It checks the
 * result-screen calculation before that point is used to select the visible
 * recommendation. It owns `src/game/ask-recommendation.ts#askRecommendationIndex`.
 *
 * ```ts
 * askRecommendationIndex(["no", …]) // → 0: don't ask when there are no Yes answers
 * askRecommendationIndex(["yes", "no", …]) // → 1: one Yes advances one level
 * askRecommendationIndex([nine "yes" answers, "no"]) // → 9: maximum level
 * askRecommendationIndex([ten "yes" answers]) // → 9: the scale is capped at its maximum
 * ```
 *
 * Why does a tenth Yes not move the result? Zero Yes already occupies the
 * first of the ten available levels, so nine Yes answers reach the final
 * level and further signals retain it. The answer set supplies the signals,
 * and this fixed ten-level quiz supplies the scale's upper bound.
 *
 * For every ten-answer ask-strength history with no Yes answers, the index is
 * zero. For every history with one through nine Yes answers, its index equals
 * that count. For every history with at least nine Yes answers, its index is
 * nine. Decision by Shannon Bux (GitHub shannonbux), 2026-12-05: each Yes
 * advances the response through nine signals, while the ten-level scale never
 * produces an index beyond its final recommendation.
 *
 * The model counts the answer-set signals directly and caps that count by the
 * scale length; it does not import the production calculation. The histories
 * generate every valid ten-answer shape and construct the zero, intermediate,
 * and capped boundaries. The driver records the result-screen index, and each
 * check compares that public calculation at the recommendation checkpoint.
 *
 * This oracle does not establish how the response index is rendered as text,
 * nor does it cover unanswered questions or the separate yes/no decision mode.
 */
import fc from "fast-check"
import { differs, oracleProperty, pass } from "@tanstack/oracles"

import {
  askRecommendationIndex,
  type AskAnswer,
} from "../src/game/ask-recommendation"

const responseCount = 10
const responseMaximum = responseCount - 1

type AskHistory = { answers: AskAnswer[] }

const answerArbitrary = fc.constantFrom<Exclude<AskAnswer, null>>("yes", "no")
const askHistoryArbitrary = fc.record({
  answers: fc.array(answerArbitrary, {
    minLength: responseCount,
    maxLength: responseCount,
  }),
})

const noAnswers = (): AskAnswer[] =>
  Array.from({ length: responseCount }, () => "no")
const yesCount = (answers: readonly AskAnswer[]) =>
  answers.reduce((count, answer) => count + Number(answer === "yes"), 0)

/** The independent scale model follows the approved yes-count rule. */
const modeledRecommendationIndex = (history: AskHistory) =>
  Math.min(yesCount(history.answers), responseMaximum)

const observedRecommendationIndex = (
  observations: readonly { checkpoint: string; value: unknown }[]
) =>
  observations.find(({ checkpoint }) => checkpoint === "recommendation")?.value

const driver = (
  history: AskHistory,
  observe: (checkpoint: string, value: unknown) => void
) => {
  observe("recommendation", askRecommendationIndex(history.answers))
}

const corruptRecommendation =
  (index: number) =>
  (observations: readonly { checkpoint: string; value: unknown }[]) =>
    observations.map((observation) =>
      observation.checkpoint === "recommendation"
        ? { ...observation, value: index }
        : observation
    )

oracleProperty({
  id: "ask-strength-zero-signals",
  law: {
    statement:
      "For every ten-answer ask-strength history with no Yes answers, the recommendation index is zero.",
    authority:
      "Decision by Shannon Bux (GitHub shannonbux), 2026-12-05: zero Yes answers starts at the first response level.",
    limits:
      "Only the numeric recommendation index is checked; response text and unanswered questions are outside this property.",
  },
  owns: ["src/game/ask-recommendation.ts#askRecommendationIndex"],
  histories: {
    arbitrary: askHistoryArbitrary,
    states: ["zero signals"],
    runs: 100,
    fixedSeeds: [20_261_205],
    constructed: [
      {
        name: "no Yes answers",
        enters: ["zero signals"],
        build: (): AskHistory => ({ answers: noAnswers() }),
      },
    ],
  },
  reached: (history) =>
    yesCount(history.answers) === 0 ? ["zero signals"] : [],
  model: modeledRecommendationIndex,
  driver,
  check: (history, observations, expected) => {
    if (yesCount(history.answers) !== 0) return pass

    return (
      differs(
        "recommendation",
        "zero signals start the scale",
        observedRecommendationIndex(observations),
        expected
      ) ?? pass
    )
  },
  calibrations: [
    {
      name: "zero signals must not advance",
      law: "zero signals start the scale",
      history: { constructed: "no Yes answers" },
      corrupt: corruptRecommendation(1),
    },
  ],
})

oracleProperty({
  id: "ask-strength-intermediate-signals",
  law: {
    statement:
      "For every ten-answer ask-strength history with one through nine Yes answers, the recommendation index equals the Yes count.",
    authority:
      "Decision by Shannon Bux (GitHub shannonbux), 2026-12-05: each Yes advances the response by one level through nine signals.",
    limits:
      "Only the numeric recommendation index is checked; the zero and capped boundaries are owned by their companion properties.",
  },
  owns: ["src/game/ask-recommendation.ts#askRecommendationIndex"],
  histories: {
    arbitrary: askHistoryArbitrary,
    states: ["intermediate signals"],
    runs: 100,
    fixedSeeds: [20_261_205],
    constructed: [
      {
        name: "one Yes answer",
        enters: ["intermediate signals"],
        build: (): AskHistory => ({
          answers: ["yes", ...noAnswers().slice(1)],
        }),
      },
    ],
  },
  reached: (history) => {
    const count = yesCount(history.answers)
    return count > 0 && count < responseMaximum ? ["intermediate signals"] : []
  },
  model: modeledRecommendationIndex,
  driver,
  check: (history, observations, expected) => {
    const count = yesCount(history.answers)
    if (count === 0 || count >= responseMaximum) return pass

    return (
      differs(
        "recommendation",
        "intermediate signals advance one level each",
        observedRecommendationIndex(observations),
        expected
      ) ?? pass
    )
  },
  calibrations: [
    {
      name: "one Yes answer advances from zero",
      law: "intermediate signals advance one level each",
      history: { constructed: "one Yes answer" },
      corrupt: corruptRecommendation(0),
    },
  ],
})

oracleProperty({
  id: "ask-strength-capped-signals",
  law: {
    statement:
      "For every ten-answer ask-strength history with at least nine Yes answers, the recommendation index remains at the ninth and final index.",
    authority:
      "Decision by Shannon Bux (GitHub shannonbux), 2026-12-05: nine or more Yes answers select the final response level.",
    limits:
      "Only the numeric recommendation index is checked; the response text and the reason for each answer are outside this property.",
  },
  owns: ["src/game/ask-recommendation.ts#askRecommendationIndex"],
  histories: {
    arbitrary: askHistoryArbitrary,
    states: ["capped signals"],
    runs: 100,
    fixedSeeds: [20_261_205],
    constructed: [
      {
        name: "nine Yes answers",
        enters: ["capped signals"],
        build: (): AskHistory => ({
          answers: [
            ...Array.from({ length: responseMaximum }, () => "yes" as const),
            "no",
          ],
        }),
      },
    ],
  },
  reached: (history) =>
    yesCount(history.answers) >= responseMaximum ? ["capped signals"] : [],
  model: modeledRecommendationIndex,
  driver,
  check: (history, observations, expected) => {
    if (yesCount(history.answers) < responseMaximum) return pass

    return (
      differs(
        "recommendation",
        "nine or more signals stay on the final level",
        observedRecommendationIndex(observations),
        expected
      ) ?? pass
    )
  },
  calibrations: [
    {
      name: "nine Yes answers reaches the final level",
      law: "nine or more signals stay on the final level",
      history: { constructed: "nine Yes answers" },
      corrupt: corruptRecommendation(responseMaximum - 1),
    },
  ],
})
