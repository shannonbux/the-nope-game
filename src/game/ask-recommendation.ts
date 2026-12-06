export type AskAnswer = "yes" | "no" | null
const askResponseMaximum = 9

/**
 * Converts the answers in the ask-strength quiz into a position in its
 * response scale. The result screen supplies the ten available responses.
 */
export function askRecommendationIndex(answers: readonly AskAnswer[]) {
  let affirmativeSignals = 0

  for (const answer of answers) {
    if (answer === "yes") affirmativeSignals += 1
  }

  return Math.min(askResponseMaximum, affirmativeSignals)
}
