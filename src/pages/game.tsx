/** @jsxImportSource theme-ui */
import React from "react"
import { Link } from "@tanstack/react-router"
import Spinner from "react-spinkit"

import checkNo from "../images/nopegame-v2/check-no.svg"
import checkYes from "../images/nopegame-v2/check-yes.svg"
import arrowLeft from "../images/nopegame-v2/arrow-left.svg"
import arrowRight from "../images/nopegame-v2/arrow-right.svg"
import {
  askRecommendationIndex,
  type AskAnswer,
} from "../game/ask-recommendation"
import {
  readSimilarSituationsCache,
  writeSimilarSituationsCache,
} from "../game/similar-situations"
import { colors, desktopMedia, spacing, typography } from "../game/ui-tokens"

type Answer = AskAnswer
type AnswerChoice = Exclude<Answer, null>
type Mode = "ask" | "answer" | ""
type ScreenName = "explore" | "request" | "question" | "result"

interface Question {
  prompt: string
  note?: string
}

const answerQuestions = [
  {
    prompt: `Is the request clear to me?`,
    note: `If the request is not clear, consider asking for clarification before continuing.`,
  },
  {
    prompt: `Can I give the person what they want?`,
    note: `If you can't actually do the thing requested, your answer is almost certainly no.`,
  },
  { prompt: `Is maintaining the relationship more important than saying no?` },
  { prompt: `Will saying no be against my values and make me feel guilty?` },
  { prompt: `Am I required by law or moral code to do it?` },
  { prompt: `Is the other person responsible for telling me what to do?` },
  { prompt: `Is the request appropriate to my relationship with this person?` },
  { prompt: `Do I owe this person a favor because they do a lot for me?` },
  { prompt: `In the long term, will I regret saying no?` },
  { prompt: `Is now a good time to say no?` },
]

const answerResponses = [
  `Do it without being asked.`,
  `Don’t complain; do it cheerfully.`,
  `Do it, even if you’re not cheerful about it.`,
  `Do it, but show that you’d rather not.`,
  `Say you’d rather not, but do it gracefully.`,
  `Say no firmly, but reconsider.`,
  `Say no confidently; resist saying yes.`,
  `Say no firmly; resist saying yes.`,
  `Don’t do it.`,
]

const askQuestions = [
  {
    prompt: `Do I know what I want and have the facts I need to support my request?`,
    note: `If you're not sure what you want and/or don't have the facts needed to support your request, consider clarifying what you want and/or gathering information needed to support your request before proceeding with this quiz.`,
  },
  {
    prompt: `Is this person able to give or do what I want?`,
    note: `If they can't give what is wanted, it probably makes sense to refrain from asking.`,
  },
  {
    prompt: `Is getting my objective more important than my relationship with this person?`,
  },
  { prompt: `Will asking help me feel competent and self-respecting?` },
  {
    prompt: `Is the person required by law or moral code to do or give me what I want?`,
  },
  { prompt: `Am I responsible for telling the person what to do?` },
  {
    prompt: `Is what I want appropriate for this relationship? (Is it right to ask for what I want?)`,
  },
  { prompt: `Is asking important to a long-term goal?` },
  { prompt: `Do I give as much as I get with this person?` },
  { prompt: `Is this a good time to ask? (Is the person in the right mood?)` },
]

const askResponses = [
  `Don’t ask; don’t hint.`,
  `Hint indirectly; take no.`,
  `Hint openly; take no.`,
  `Ask tentatively; take no.`,
  `Ask gracefully, but take no.`,
  `Ask confidently; take no.`,
  `Ask confidently; resist no.`,
  `Ask firmly; resist no.`,
  `Ask firmly; insist; negotiate, keep trying.`,
  `Don't take no for an answer.`,
]

const textInputSx = {
  background: `#F5F5F5`,
  border: 0,
  borderBottom: `1px solid #828282`,
  borderRadius: `4px 4px 0 0`,
  boxSizing: `border-box`,
  color: colors.text,
  fontFamily: `inherit`,
  fontSize: `16px`,
  height: `133px`,
  outline: 0,
  p: `12px`,
  resize: `vertical`,
  width: `100%`,
} as const

const noteTextSx = {
  color: colors.text,
  ...typography.note,
  m: 0,
} as const

const returnStateStorageKey = `nope-game-v2-return-state`

type ReturnState = {
  answers: Answer[]
  mode: Mode
  notes: string[]
  personalizedRecommendation?: RecommendationState
  questionIndex: number
  request: string
  saved: boolean
  screen: ScreenName
}

type RecommendationState =
  | { status: `idle`; text: `` }
  | { status: `loading`; text: `` }
  | { status: `ready`; text: string }
  | { status: `error`; text: `` }

function readReturnState(): ReturnState | null {
  if (typeof window === `undefined`) return null

  try {
    const storedState = window.sessionStorage.getItem(returnStateStorageKey)
    if (!storedState) return null
    window.sessionStorage.removeItem(returnStateStorageKey)
    return JSON.parse(storedState) as ReturnState
  } catch {
    window.sessionStorage.removeItem(returnStateStorageKey)
    return null
  }
}

function buildPersonalizedRecommendationPrompt({
  answers,
  mode,
  notes,
  questions,
  recommendation,
  request,
}: {
  answers: Answer[]
  mode: Mode
  notes: string[]
  questions: Question[]
  recommendation: string
  request: string
}) {
  const modeLabel =
    mode === `ask`
      ? `How strongly to ask for something`
      : `How strongly to say yes or no to something`
  const requestLabel =
    mode === `ask` ? `What I want to ask` : `What I want to respond to`
  const answerDetails = questions
    .map((question, index) => {
      const answer = answers[index] === `yes` ? `Yes` : `No`
      const note = notes[index]?.trim()
      return `${index + 1}. ${question.prompt} ${answer}.${
        note ? ` ${note}` : ``
      }`
    })
    .join(`\n`)

  return `Quiz context

Mode: ${modeLabel}
${requestLabel}: ${request}
Quiz recommendation: ${recommendation}

My answers and notes:
${answerDetails}

Please create my personalized recommendation.`
}

function buildSessionCopyText({
  personalizedPrompt,
  personalizedRecommendation,
}: {
  personalizedPrompt: string
  personalizedRecommendation: RecommendationState
}) {
  const quizContext = personalizedPrompt.replace(
    `\n\nPlease create my personalized recommendation.`,
    ``
  )
  const personalizedTips =
    personalizedRecommendation.status === `ready`
      ? personalizedRecommendation.text
      : `Personalized tips were unavailable for this session.`

  return `I completed the Nope Game and would like to continue thinking this through.

${quizContext}

Personalized tips from the Nope Game:
${personalizedTips}

My follow-up question is:`
}

function RecommendationContent({ recommendation }: { recommendation: string }) {
  const sectionTitles = new Set([
    `What this points to`,
    `Something to consider`,
    `Words you could use`,
    `For your journal`,
  ])
  const blocks = recommendation.split(/\n\s*\n/).filter(Boolean)

  return (
    <div
      sx={{ display: `flex`, flexDirection: `column`, gap: spacing.content }}
    >
      {blocks.map((block, index) => {
        const lines = block.split(`\n`)
        const firstLine = lines[0].trim()
        const inlineSection = firstLine.match(
          /^\*\*(.+?)\*\*\s*(?:—|–|-|:)\s*(.*)$/
        )
        const title = (inlineSection?.[1] ?? firstLine)
          .replace(/^#{1,6}\s+/, ``)
          .replace(/^\*\*(.+)\*\*:?$/, `$1`)
          .trim()
        const isSectionTitle = sectionTitles.has(title)
        const content = isSectionTitle
          ? [inlineSection?.[2] ?? ``, ...lines.slice(1)].join(`\n`).trim()
          : block

        return (
          <div key={`${title}-${index}`}>
            {isSectionTitle && (
              <h3
                sx={{
                  color: colors.text,
                  ...typography.control,
                  fontWeight: 700,
                  m: 0,
                  mb: spacing.tight,
                }}
              >
                {title}
              </h3>
            )}
            {content && (
              <p
                sx={{
                  ...typography.body,
                  m: 0,
                  whiteSpace: `pre-line`,
                }}
              >
                {content}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

function PersonalizedRecommendation({
  prompt,
  state,
  setState,
}: {
  prompt: string
  state: RecommendationState
  setState: React.Dispatch<React.SetStateAction<RecommendationState>>
}) {
  const isMounted = React.useRef(false)
  const isRequestInFlight = React.useRef(false)

  React.useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])

  const requestRecommendation = React.useCallback(async () => {
    if (isRequestInFlight.current) return

    isRequestInFlight.current = true
    setState({ status: `loading`, text: `` })

    try {
      const response = await fetch(`/api/personalized-recommendation`, {
        body: JSON.stringify({ prompt }),
        headers: { "Content-Type": `application/json` },
        method: `POST`,
      })
      const data = (await response.json()) as {
        recommendation?: unknown
      }

      if (!response.ok || typeof data.recommendation !== `string`)
        throw new Error(`Personalized recommendation request failed.`)

      if (isMounted.current)
        setState({ status: `ready`, text: data.recommendation })
    } catch {
      if (isMounted.current) setState({ status: `error`, text: `` })
    } finally {
      isRequestInFlight.current = false
    }
  }, [prompt, setState])

  React.useEffect(() => {
    if (state.status === `idle`) void requestRecommendation()
  }, [requestRecommendation, state.status])

  return (
    <section
      aria-live="polite"
      sx={{
        display: `flex`,
        flexDirection: `column`,
        gap: spacing.control,
        width: `100%`,
      }}
    >
      {state.status === `loading` && (
        <div
          sx={{
            alignItems: `center`,
            display: `flex`,
            gap: spacing.inline,
          }}
        >
          <Spinner name="ball-grid-beat" color={colors.purple} fadeIn="none" />
          <p sx={{ ...typography.body, m: 0 }}>Thinking this through…</p>
        </div>
      )}
      {state.status === `ready` && (
        <RecommendationContent recommendation={state.text} />
      )}
      {state.status === `error` && (
        <>
          <p sx={{ ...typography.body, m: 0 }}>
            We couldn’t create your personalized recommendation right now.
          </p>
          <button
            type="button"
            onClick={() => void requestRecommendation()}
            sx={{
              alignSelf: `flex-start`,
              background: `none`,
              border: 0,
              color: colors.blue,
              cursor: `pointer`,
              fontFamily: `inherit`,
              fontSize: `16px`,
              lineHeight: `21.28px`,
              p: 0,
              textDecoration: `underline`,
              WebkitTapHighlightColor: `transparent`,
            }}
          >
            Try again
          </button>
        </>
      )}
    </section>
  )
}

function answerRecommendationIndex({
  affirmativeSignals,
  questionCount,
  responseCount,
}: {
  affirmativeSignals: number
  questionCount: number
  responseCount: number
}) {
  return Math.ceil(
    ((questionCount - affirmativeSignals) * (responseCount - 1)) / questionCount
  )
}

function Icon({ src, alt = `` }: { src: string; alt?: string }) {
  return <img src={src} alt={alt} sx={{ display: `block` }} />
}

function ActionButton({
  children,
  direction,
  onClick,
  disabled = false,
  showIcon = true,
}: {
  children: React.ReactNode
  direction: "back" | "next"
  onClick: () => void
  disabled?: boolean
  showIcon?: boolean
}) {
  const icon = direction === `back` ? arrowLeft : arrowRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      sx={{
        alignItems: `center`,
        background: colors.bluePale,
        border: `0.5px solid ${colors.blue}`,
        borderRadius: `2px`,
        boxSizing: `border-box`,
        color: colors.blue,
        cursor: disabled ? `not-allowed` : `pointer`,
        display: `inline-flex`,
        fontFamily: `inherit`,
        fontSize: `16px`,
        gap: `8px`,
        height: `44px`,
        justifyContent: `center`,
        lineHeight: `21.28px`,
        opacity: disabled ? 0.45 : 1,
        px: 0,
        py: `2px`,
        width: `88px`,
        WebkitTapHighlightColor: `transparent`,
        "&:active": disabled ? {} : { background: `rgba(47, 103, 144, 0.18)` },
      }}
    >
      {direction === `back` && showIcon && <Icon src={icon} />}
      <span>{children}</span>
      {direction === `next` && showIcon && <Icon src={icon} />}
    </button>
  )
}

function ChoiceButton({
  children,
  value,
  selected,
  onClick,
}: {
  children: React.ReactNode
  value: AnswerChoice
  selected: boolean
  onClick: () => void
}) {
  const isYes = value === `yes`
  const palette = isYes
    ? { color: colors.purple, background: colors.purplePale, icon: checkYes }
    : { color: colors.magenta, background: colors.magentaPale, icon: checkNo }
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      sx={{
        alignItems: `center`,
        background: selected
          ? isYes
            ? `#E8E2FF`
            : `#F4E0FB`
          : palette.background,
        border: `0.5px solid ${palette.color}`,
        borderRadius: `2px`,
        boxSizing: `border-box`,
        boxShadow: selected ? `inset 0 0 0 1px ${palette.color}` : `none`,
        color: palette.color,
        cursor: `pointer`,
        display: `inline-flex`,
        fontFamily: `inherit`,
        fontSize: `16px`,
        gap: `8px`,
        height: `44px`,
        justifyContent: `flex-start`,
        lineHeight: `21.28px`,
        pl: `12px`,
        pr: 0,
        py: `2px`,
        width: `80px`,
        WebkitTapHighlightColor: `transparent`,
        "@media (hover: hover) and (pointer: fine)": {
          "&:hover": {
            background: isYes ? `#E8E2FF` : `#F4E0FB`,
          },
        },
        "&:active": { background: isYes ? `#E8E2FF` : `#F4E0FB` },
      }}
    >
      <span>{children}</span>
      <span
        sx={{
          alignItems: `center`,
          display: `flex`,
          justifyContent: `center`,
        }}
      >
        {selected && <Icon src={palette.icon} />}
      </span>
    </button>
  )
}

function Screen({ children }: { children: React.ReactNode }) {
  return (
    <main
      sx={{
        alignItems: `flex-start`,
        background: colors.white,
        boxSizing: `border-box`,
        color: colors.text,
        display: `flex`,
        flexDirection: `column`,
        ...typography.body,
        gap: spacing.section,
        margin: `0 auto`,
        minHeight: `100vh`,
        position: `relative`,
        px: spacing.content,
        py: spacing.section,
        width: `393px`,
        maxWidth: `100%`,
        [desktopMedia]: {
          gap: spacing.page,
          px: spacing.page,
          py: spacing.desktopPage,
          width: `680px`,
        },
      }}
    >
      {children}
    </main>
  )
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h1
      sx={{
        color: `#000000`,
        ...typography.sectionHeading,
        fontWeight: 700,
        m: 0,
      }}
    >
      {children}
    </h1>
  )
}

function Progress({
  completed,
  questions,
}: {
  completed: number
  questions: Question[]
}) {
  const remaining = questions.length - completed
  return (
    <div
      aria-label={`${completed} of ${questions.length} questions completed`}
      sx={{
        display: `flex`,
        gap: completed > 0 && remaining > 0 ? `2px` : 0,
        height: `4px`,
        width: `100%`,
      }}
    >
      {completed > 0 && (
        <span
          sx={{
            background: colors.blue,
            borderRadius: `4px`,
            flex: completed,
          }}
        />
      )}
      {remaining > 0 && (
        <span
          sx={{
            background: colors.gray,
            borderRadius: `4px`,
            flex: remaining,
          }}
        />
      )}
    </div>
  )
}

function TextInput({
  ariaLabel,
  value,
  onChange,
  helper,
}: {
  ariaLabel: string
  value: string
  onChange: (value: string) => void
  helper: string
}) {
  return (
    <div
      sx={{
        display: `flex`,
        flexDirection: `column`,
        gap: `4px`,
        width: `100%`,
      }}
    >
      <textarea
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        sx={textInputSx}
      />
      <span
        sx={{
          color: colors.text,
          fontFamily: typography.note.fontFamily,
          fontSize: `10px`,
          lineHeight: `14.5px`,
        }}
      >
        {helper}
      </span>
    </div>
  )
}

function ExploreScreen({
  mode,
  setMode,
  onNext,
}: {
  mode: Mode
  setMode: React.Dispatch<React.SetStateAction<Mode>>
  onNext: () => void
}) {
  const modes: Array<{
    id: Exclude<Mode, "">
    label: string
    color: string
    background: string
  }> = [
    {
      id: `ask`,
      label: `ask for something`,
      color: colors.purple,
      background: colors.purplePale,
    },
    {
      id: `answer`,
      label: `say yes or no to something`,
      color: colors.magenta,
      background: colors.magentaPale,
    },
  ]
  return (
    <Screen>
      <Heading>Welcome to the Nope Game!</Heading>
      <p sx={{ fontSize: `16px`, lineHeight: `21.28px`, m: 0 }}>
        This game helps you decide how strongly to ask for something or say yes
        or no to something.
      </p>
      <Heading>Decide how strongly to:</Heading>
      <div
        sx={{
          alignItems: `flex-start`,
          display: `flex`,
          flexDirection: `column`,
          gap: `12px`,
          width: `100%`,
        }}
      >
        {modes.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
            sx={{
              alignItems: `center`,
              background:
                mode === item.id
                  ? item.id === `ask`
                    ? `#E8E2FF`
                    : `#F4E0FB`
                  : item.background,
              border: `0.5px solid ${item.color}`,
              borderRadius: `2px`,
              boxShadow:
                mode === item.id ? `inset 0 0 0 1px ${item.color}` : `none`,
              color: item.color,
              cursor: `pointer`,
              display: `inline-flex`,
              fontFamily: `inherit`,
              fontSize: `16px`,
              gap: `8px`,
              height: `44px`,
              justifyContent: `space-between`,
              lineHeight: `21.28px`,
              pl: `12px`,
              pr: `12px`,
              py: `2px`,
              textAlign: `left`,
              whiteSpace: `nowrap`,
              WebkitTapHighlightColor: `transparent`,
              width: `100%`,
              "@media (hover: hover) and (pointer: fine)": {
                "&:hover": {
                  background: item.id === `ask` ? `#E8E2FF` : `#F4E0FB`,
                },
              },
              "&:active": {
                background: item.id === `ask` ? `#E8E2FF` : `#F4E0FB`,
              },
            }}
          >
            <span>{item.label}</span>
            <span
              sx={{
                alignItems: `center`,
                display: `flex`,
                justifyContent: `center`,
              }}
            >
              {mode === item.id && <Icon src={checkYes} />}
            </span>
          </button>
        ))}
      </div>
      <div sx={{ display: `flex`, justifyContent: `flex-end`, width: `100%` }}>
        <ActionButton direction="next" onClick={onNext} disabled={mode === ``}>
          Next
        </ActionButton>
      </div>
    </Screen>
  )
}

function RequestScreen({
  mode,
  request,
  setRequest,
  onBack,
  onNext,
}: {
  mode: Mode
  request: string
  setRequest: React.Dispatch<React.SetStateAction<string>>
  onBack: () => void
  onNext: () => void
}) {
  return (
    <Screen>
      <Heading>
        {mode === `ask` ? `What do you want to ask?` : `What is the request?`}
      </Heading>
      <TextInput
        ariaLabel="Request description"
        value={request}
        onChange={setRequest}
        helper="A description of the request."
      />
      <div
        sx={{
          display: `flex`,
          justifyContent: `space-between`,
          width: `100%`,
        }}
      >
        <ActionButton direction="back" onClick={onBack}>
          Back
        </ActionButton>
        <ActionButton direction="next" onClick={onNext}>
          Next
        </ActionButton>
      </div>
    </Screen>
  )
}

function RequestSummary({
  request,
  onEdit,
  showHeading = false,
}: {
  request: string
  onEdit: () => void
  showHeading?: boolean
}) {
  const requestSummary =
    request ||
    `My coworker wants me to water her plants while she’s out of town.`
  const requestTextRef = React.useRef<HTMLSpanElement>(null)
  const [isExpanded, setIsExpanded] = React.useState(false)
  const [isOverflowing, setIsOverflowing] = React.useState(false)

  React.useLayoutEffect(() => {
    const requestText = requestTextRef.current
    if (!requestText || isExpanded) return

    const measureOverflow = () =>
      setIsOverflowing(requestText.scrollWidth > requestText.clientWidth)

    measureOverflow()
    const observer = new ResizeObserver(measureOverflow)
    observer.observe(requestText)
    return () => observer.disconnect()
  }, [isExpanded, requestSummary])

  const editButton = (
    <button
      type="button"
      onClick={onEdit}
      sx={{
        background: `none`,
        border: 0,
        color: colors.blue,
        cursor: `pointer`,
        font: `inherit`,
        p: 0,
        textDecoration: `underline`,
      }}
    >
      Edit
    </button>
  )

  if (showHeading)
    return (
      <section sx={{ display: `flex`, flexDirection: `column`, gap: `8px` }}>
        <Heading>Request</Heading>
        <p
          sx={{
            color: colors.text,
            fontFamily: `inherit`,
            fontSize: `16px`,
            lineHeight: `21.28px`,
            m: 0,
          }}
        >
          {requestSummary} {editButton}
        </p>
      </section>
    )

  return (
    <section
      sx={{
        background: `#F5F5F5`,
        borderLeft: `2px solid #828282`,
        borderRadius: `2px 0 0 2px`,
        boxSizing: `border-box`,
        display: `flex`,
        flexDirection: `column`,
        gap: spacing.tight,
        p: spacing.control,
        width: `100%`,
      }}
    >
      <p
        sx={{
          ...typography.note,
          color: `#666666`,
          fontWeight: 700,
          letterSpacing: `0.04em`,
          m: 0,
          textTransform: `uppercase`,
        }}
      >
        Request
      </p>
      {isExpanded ? (
        <p sx={{ ...typography.body, m: 0 }}>
          {requestSummary} {editButton}
        </p>
      ) : (
        <div
          sx={{ alignItems: `baseline`, display: `flex`, gap: spacing.inline }}
        >
          <span
            ref={requestTextRef}
            sx={{
              ...typography.body,
              flex: `1 1 auto`,
              minWidth: 0,
              overflow: `hidden`,
              textOverflow: `ellipsis`,
              whiteSpace: `nowrap`,
            }}
          >
            {requestSummary}
          </span>
          {isOverflowing ? (
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              sx={{
                background: `none`,
                border: 0,
                color: colors.blue,
                cursor: `pointer`,
                flex: `0 0 auto`,
                font: `inherit`,
                p: 0,
                textDecoration: `underline`,
              }}
            >
              More
            </button>
          ) : (
            editButton
          )}
        </div>
      )}
    </section>
  )
}

function QuestionScreen({
  answers,
  notes,
  questions,
  index,
  request,
  onAnswer,
  onNote,
  onBack,
  onNext,
  onEdit,
}: {
  answers: Answer[]
  notes: string[]
  questions: Question[]
  index: number
  request: string
  onAnswer: (answer: AnswerChoice) => void
  onNote: (note: string) => void
  onBack: () => void
  onNext: () => void
  onEdit: () => void
}) {
  const question = questions[index]
  const answer = answers[index]
  const [detailsVisible, setDetailsVisible] = React.useState(false)

  React.useEffect(() => setDetailsVisible(false), [index])

  return (
    <Screen>
      <Progress
        completed={answers.filter(Boolean).length}
        questions={questions}
      />
      <RequestSummary request={request} onEdit={onEdit} />
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: `16px`,
          width: `100%`,
        }}
      >
        <p sx={{ fontSize: `16px`, lineHeight: `21.28px`, m: 0 }}>
          {`${index + 1}. ${question.prompt}`}
        </p>
        <div sx={{ display: `flex`, gap: `12px` }}>
          <ChoiceButton
            value="yes"
            selected={answer === `yes`}
            onClick={() => onAnswer(`yes`)}
          >
            Yes
          </ChoiceButton>
          <ChoiceButton
            value="no"
            selected={answer === `no`}
            onClick={() => onAnswer(`no`)}
          >
            No
          </ChoiceButton>
        </div>
        {answer === `no` && question.note && (
          <div
            role="status"
            sx={{
              alignItems: `stretch`,
              display: `flex`,
              gap: `8px`,
              width: `100%`,
            }}
          >
            <span sx={{ background: `#38628C`, flex: `0 0 2px` }} />
            <p sx={noteTextSx}>
              <strong>Note: </strong>
              {question.note}
            </p>
          </div>
        )}
      </section>
      {detailsVisible ? (
        <TextInput
          ariaLabel={`Optional note for: ${question.prompt}`}
          value={notes[index]}
          onChange={onNote}
          helper="Add an optional note about why you answered this way."
        />
      ) : (
        <button
          type="button"
          onClick={() => setDetailsVisible(true)}
          sx={{
            background: `none`,
            border: 0,
            color: colors.blue,
            cursor: `pointer`,
            fontFamily: `inherit`,
            fontSize: `16px`,
            lineHeight: `21.28px`,
            p: 0,
            textDecoration: `underline`,
            WebkitTapHighlightColor: `transparent`,
          }}
        >
          Add more details
        </button>
      )}
      <div
        sx={{
          display: `flex`,
          justifyContent: `space-between`,
          width: `100%`,
        }}
      >
        <ActionButton direction="back" onClick={onBack}>
          Back
        </ActionButton>
        <ActionButton
          direction="next"
          onClick={onNext}
          disabled={answer === null}
        >
          Next
        </ActionButton>
      </div>
    </Screen>
  )
}

function ResultScreen({
  answers,
  notes,
  request,
  mode,
  questions,
  responses,
  saved,
  personalizedRecommendation,
  setPersonalizedRecommendation,
  onBack,
  onEdit,
  onSave,
  onRestart,
  onViewSimilarSituations,
}: {
  answers: Answer[]
  notes: string[]
  request: string
  mode: Mode
  questions: Question[]
  responses: string[]
  saved: boolean
  personalizedRecommendation: RecommendationState
  setPersonalizedRecommendation: React.Dispatch<
    React.SetStateAction<RecommendationState>
  >
  onBack: () => void
  onEdit: () => void
  onSave: () => void
  onRestart: () => void
  onViewSimilarSituations: (context: string) => void
}) {
  const affirmativeSignals = answers.reduce((total, answer, index) => {
    const supportsYes =
      mode === `ask`
        ? answer === `yes`
        : index === questions.length - 1
          ? answer === `no`
          : answer === `yes`
    return total + (supportsYes ? 1 : 0)
  }, 0)
  const recommendationIndex =
    mode === `ask`
      ? askRecommendationIndex(answers)
      : answerRecommendationIndex({
          affirmativeSignals,
          questionCount: questions.length,
          responseCount: responses.length,
        })
  const recommendation = responses[recommendationIndex]
  const requestSummary =
    request ||
    `My coworker wants me to water her plants while she’s out of town.`
  const personalizedPrompt = buildPersonalizedRecommendationPrompt({
    answers,
    mode,
    notes,
    questions,
    recommendation,
    request: requestSummary,
  })
  const [copyStatus, setCopyStatus] = React.useState<
    `idle` | `copied` | `error`
  >(`idle`)
  const canCopySession =
    personalizedRecommendation.status === `ready` ||
    personalizedRecommendation.status === `error`
  const copyWholeSession = async () => {
    try {
      await navigator.clipboard.writeText(
        buildSessionCopyText({ personalizedPrompt, personalizedRecommendation })
      )
      setCopyStatus(`copied`)
    } catch {
      setCopyStatus(`error`)
    }
  }
  return (
    <Screen>
      <RequestSummary request={request} onEdit={onEdit} showHeading />
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: `8px`,
          width: `100%`,
        }}
      >
        <Heading>Recommendation</Heading>
        <div
          aria-label={`Nope Game recommends: ${recommendation}`}
          sx={{
            background: colors.purplePale,
            borderLeft: `2px solid ${colors.purple}`,
            borderRadius: `2px 0 0 2px`,
            boxSizing: `border-box`,
            p: `12px`,
          }}
        >
          <p
            sx={{
              fontSize: `16px`,
              fontWeight: 400,
              lineHeight: `21.28px`,
              m: 0,
            }}
          >
            {recommendation}
          </p>
        </div>
      </section>
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: `8px`,
          width: `100%`,
        }}
      >
        <Heading>Personalized Tips</Heading>
        <div
          sx={{
            display: `flex`,
            flexDirection: `column`,
            gap: spacing.content,
            width: `100%`,
          }}
        >
          <PersonalizedRecommendation
            prompt={personalizedPrompt}
            state={personalizedRecommendation}
            setState={setPersonalizedRecommendation}
          />
          <Link
            to="/similar-situations"
            onClick={() => onViewSimilarSituations(personalizedPrompt)}
            sx={{
              alignSelf: `flex-start`,
              color: colors.blue,
              fontSize: `16px`,
              lineHeight: `21.28px`,
            }}
          >
            See similar situations
          </Link>
        </div>
      </section>
      <div
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: spacing.section,
          mt: `auto`,
          width: `100%`,
        }}
      >
        <button
          type="button"
          disabled={!canCopySession}
          onClick={() => void copyWholeSession()}
          aria-live="polite"
          sx={{
            alignSelf: `flex-start`,
            background: colors.bluePale,
            border: `0.5px solid ${colors.blue}`,
            borderRadius: `2px`,
            color: colors.blue,
            cursor: canCopySession ? `pointer` : `not-allowed`,
            fontFamily: `inherit`,
            fontSize: `16px`,
            height: `44px`,
            lineHeight: `21.28px`,
            opacity: canCopySession ? 1 : 0.45,
            px: `12px`,
            py: `2px`,
            WebkitTapHighlightColor: `transparent`,
            "&:active": canCopySession
              ? { background: `rgba(47, 103, 144, 0.18)` }
              : {},
          }}
        >
          {canCopySession
            ? copyStatus === `copied`
              ? `Copied`
              : copyStatus === `error`
                ? `Copy failed`
                : `Copy whole session`
            : `Preparing session…`}
        </button>
        <div
          sx={{
            display: `flex`,
            justifyContent: `space-between`,
            width: `100%`,
            [desktopMedia]: {
              gap: spacing.control,
              "& > :first-child": { marginRight: `auto` },
            },
          }}
        >
          <ActionButton direction="back" onClick={onBack}>
            Back
          </ActionButton>
          <ActionButton direction="next" onClick={onRestart} showIcon={false}>
            Restart
          </ActionButton>
          <ActionButton direction="next" onClick={onSave} showIcon={false}>
            {saved ? `Saved` : `Save`}
          </ActionButton>
        </div>
      </div>
    </Screen>
  )
}

export default function Game() {
  const [returnState] = React.useState(readReturnState)
  const [screen, setScreen] = React.useState<ScreenName>(
    returnState?.screen ?? `explore`
  )
  const [mode, setMode] = React.useState<Mode>(returnState?.mode ?? ``)
  const [request, setRequest] = React.useState<string>(
    returnState?.request ?? ``
  )
  const [questionIndex, setQuestionIndex] = React.useState(
    returnState?.questionIndex ?? 0
  )
  const [answers, setAnswers] = React.useState<Answer[]>(
    () => returnState?.answers ?? Array<Answer>(askQuestions.length).fill(null)
  )
  const [notes, setNotes] = React.useState<string[]>(
    () => returnState?.notes ?? Array<string>(askQuestions.length).fill(``)
  )
  const [saved, setSaved] = React.useState(returnState?.saved ?? false)
  const [personalizedRecommendation, setPersonalizedRecommendation] =
    React.useState<RecommendationState>(
      () =>
        returnState?.personalizedRecommendation ?? { status: `idle`, text: `` }
    )
  const setAnswer = (answer: AnswerChoice) => {
    setPersonalizedRecommendation({ status: `idle`, text: `` })
    setAnswers((current) => {
      const next = [...current]
      next[questionIndex] = next[questionIndex] === answer ? null : answer
      return next
    })
  }
  const setNote = (note: string) => {
    setPersonalizedRecommendation({ status: `idle`, text: `` })
    setNotes((current) => {
      const next = [...current]
      next[questionIndex] = note
      return next
    })
  }
  const goNext = () => {
    if (questionIndex === activeQuestions.length - 1) setScreen(`result`)
    else setQuestionIndex((current) => current + 1)
  }
  const saveGame = () => {
    if (typeof window !== `undefined`)
      window.localStorage.setItem(
        `nope-game-v2`,
        JSON.stringify({
          answers,
          notes,
          request,
          savedAt: new Date().toISOString(),
        })
      )
    setSaved(true)
  }
  const activeQuestions = mode === `ask` ? askQuestions : answerQuestions
  const activeResponses = mode === `ask` ? askResponses : answerResponses
  const activeAnswers = answers.slice(0, activeQuestions.length)
  const activeNotes = notes.slice(0, activeQuestions.length)
  const startGame = () => {
    setQuestionIndex(0)
    setAnswers(Array<Answer>(askQuestions.length).fill(null))
    setNotes(Array<string>(askQuestions.length).fill(``))
    setPersonalizedRecommendation({ status: `idle`, text: `` })
    setSaved(false)
    setScreen(`request`)
  }
  if (screen === `explore`)
    return <ExploreScreen mode={mode} setMode={setMode} onNext={startGame} />
  if (screen === `request`)
    return (
      <RequestScreen
        mode={mode}
        request={request}
        setRequest={(nextRequest) => {
          setPersonalizedRecommendation({ status: `idle`, text: `` })
          setRequest(nextRequest)
        }}
        onBack={() => setScreen(`explore`)}
        onNext={() => setScreen(`question`)}
      />
    )
  if (screen === `result`)
    return (
      <ResultScreen
        answers={activeAnswers}
        notes={activeNotes}
        request={request}
        mode={mode}
        questions={activeQuestions}
        responses={activeResponses}
        saved={saved}
        personalizedRecommendation={personalizedRecommendation}
        setPersonalizedRecommendation={setPersonalizedRecommendation}
        onBack={() => {
          setQuestionIndex(activeQuestions.length - 1)
          setScreen(`question`)
        }}
        onEdit={() => setScreen(`request`)}
        onSave={saveGame}
        onRestart={() => {
          setMode(``)
          setRequest(``)
          setQuestionIndex(0)
          setAnswers(Array<Answer>(askQuestions.length).fill(null))
          setNotes(Array<string>(askQuestions.length).fill(``))
          setPersonalizedRecommendation({ status: `idle`, text: `` })
          setSaved(false)
          setScreen(`explore`)
        }}
        onViewSimilarSituations={(context) => {
          if (typeof window !== `undefined`) {
            const existingSimilarSituations = readSimilarSituationsCache()
            if (existingSimilarSituations?.context !== context)
              writeSimilarSituationsCache({ context })
            window.sessionStorage.setItem(
              returnStateStorageKey,
              JSON.stringify({
                answers,
                mode,
                notes,
                personalizedRecommendation:
                  personalizedRecommendation.status === `loading`
                    ? { status: `idle`, text: `` }
                    : personalizedRecommendation,
                questionIndex,
                request,
                saved,
                screen,
              } satisfies ReturnState)
            )
          }
        }}
      />
    )
  return (
    <QuestionScreen
      answers={activeAnswers}
      notes={activeNotes}
      questions={activeQuestions}
      index={questionIndex}
      request={request}
      onAnswer={setAnswer}
      onNote={setNote}
      onBack={() => {
        if (questionIndex === 0) setScreen(`request`)
        else setQuestionIndex((current) => current - 1)
      }}
      onNext={goNext}
      onEdit={() => setScreen(`request`)}
    />
  )
}
