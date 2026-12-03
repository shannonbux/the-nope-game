/** @jsx jsx */
import React from "react"
import { Themed, jsx } from "theme-ui"

import { Input } from "@theme-ui/components"
import Layout from "../components/layout"
import { MdDone } from "react-icons/md"

const spacing = {
  2: `2px`,
  4: `4px`,
  8: `8px`,
  12: `12px`,
  16: `16px`,
  24: `24px`,
  32: `32px`,
  48: `48px`,
}

const teal = {
  primary: `#086F69`,
  pale: `#E2F4F1`,
}

const type = {
  body: `16px`,
  heading: `24px`,
}

function ButtonGroup({ dispatch, index, state }) {
  return (
    <div
      sx={{
        display: `flex`,
        flexShrink: 0,
        ml: 0,
        mt: spacing[8],
      }}
    >
      <Button
        isSelected={state === `yes`}
        onClick={() => dispatch({ index, state: `yes` })}
      >
        Yes
      </Button>
      <Button
        isSelected={state === `no`}
        onClick={() => dispatch({ index, state: `no` })}
      >
        No
      </Button>
    </div>
  )
}

function Button({ children, isSelected, onClick }) {
  const yesColors = {
    color: (opacity = 1) => `rgba(57,40,128,${opacity})`,
    background: `#F1EDFF`,
    backgroundSelected: `#E8E2FF`,
    backgroundPressed: `#E4DEFF`,
  }
  const noColors = {
    color: (opacity = 1) => `rgba(92,24,115,${opacity})`,
    background: `#F9EBFF`,
    backgroundSelected: `#F4E0FB`,
    backgroundPressed: `#F2DCF9`,
  }

  const colors = children === `Yes` ? yesColors : noColors

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      sx={{
        marginLeft: spacing[8],
        display: `inline-flex`,
        alignItems: `center`,
        justifyContent: `flex-start`,
        gap: spacing[8],
        minHeight: `44px`,
        pl: spacing[12],
        pr: spacing[8],
        py: spacing[4],
        borderRadius: spacing[4],
        background: isSelected ? colors.backgroundSelected : colors.background,
        cursor: `pointer`,
        outline: `none`,
        WebkitTapHighlightColor: `transparent`,
        font: `inherit`,
        fontSize: type.body,
        lineHeight: 1,
        width: `80px`,
        color: colors.color(),
        border: `2px solid ${colors.color(isSelected ? 1 : 0.5)}`,
        "&:active": {
          background: colors.backgroundPressed,
        },
        "&:first-of-type": {
          marginLeft: 0,
        },
      }}
      onClick={onClick}
    >
      <span>{children}</span>
      <span
        sx={{
          display: `inline-flex`,
          alignItems: `center`,
          justifyContent: `center`,
          height: spacing[16],
          width: spacing[16],
        }}
      >
        {isSelected ? <MdDone size={16} /> : <span />}
      </span>
    </button>
  )
}

function YesNoQuestion({ question, dispatch, index, state }) {
  const showNote = question.warnIfNo && state === `no`
  return (
    <div sx={{ py: spacing[8] }}>
      <div
        sx={{
          display: `flex`,
          flexDirection: `column`,
          alignItems: `flex-start`,
        }}
      >
        <div sx={{ fontSize: type.body }}>
          <label>{question.question}</label>
        </div>
        <ButtonGroup dispatch={dispatch} index={index} state={state} />
      </div>
      {showNote && (
        <Themed.div
          role="status"
          sx={{
            mt: spacing[8],
            maxWidth: `62ch`,
            fontStyle: `italic`,
            lineHeight: 1.4,
            fontSize: type.body,
          }}
        >
          <strong>Note:</strong> {question.warnIfNo}
        </Themed.div>
      )}
    </div>
  )
}

function ProgressIndicator({ answerCount, totalQuestions }) {
  const percentage = (answerCount / totalQuestions) * 100

  return (
    <div sx={{ mb: spacing[12], maxWidth: `600px` }}>
      <div
        role="status"
        aria-live="polite"
        sx={{
          display: `flex`,
          alignItems: `baseline`,
          justifyContent: `space-between`,
          mb: spacing[4],
          color: `rgba(57,40,128,0.88)`,
          fontSize: type.body,
        }}
      >
        <span>Questions answered</span>
        <strong>
          {answerCount} / {totalQuestions}
        </strong>
      </div>
      <div
        aria-hidden="true"
        sx={{
          height: `4px`,
          overflow: `hidden`,
          borderRadius: `999px`,
          background: `rgba(57,40,128,0.14)`,
        }}
      >
        <div
          sx={{
            height: `100%`,
            width: `${percentage}%`,
            borderRadius: `inherit`,
            background: `#392880`,
            transition: `width 180ms ease-out`,
          }}
        />
      </div>
    </div>
  )
}

const questions = [
  {
    question: "Is the request clear to me?",
    warnIfNo: `If the request isn't clear, consider asking for clarification before responding to the request.`,
  },
  {
    question: "Can I give the person what they want?",
    warnIfNo: `If you can't actually do the thing requested, your answer to the person is almost certainly "no".`,
  },
  {
    question: "Is maintaining the relationship more important than saying no?",
  },
  { question: "Will saying no be against my values and make me feel guilty?" },
  {
    question: "Am I required by law or moral code to do it?",
  },
  {
    question: "Is the other person responsible for telling me what to do?",
  },
  {
    question: "Is the request appropriate to my relationship with this person?",
  },
  {
    question: "Do I owe this person a favor because they do a lot for me?",
  },
  { question: "Is now a good time to say no?" },
]

const directives = [
  `Do it without being asked.`,
  `Don't complain; do it cheerfully.`,
  `Do it, even if you’re not cheerful about it.`,
  `Do it, but show that you’d rather not.`,
  // `Say you’d rather not, but do it gracefully.`,
  // `Say no firmly, but reconsider.`,
  // `Say no confidently; resist saying yes.`,
  `Say no; be open to negotiate.`,
  `Say no firmly; resist; negotiate.`,
  `Say no firmly; resist saying yes.`,
  `Refuse to do it.`,
]

const initialState = []

function reducer(state, action) {
  const nextState = [...state]
  nextState[action.index] =
    state[action.index] === action.state ? undefined : action.state

  return nextState
}

const lightgray = `#e2e1e1`

function scrollToAdvice(event) {
  event.preventDefault()
  const adviceHeading = document.getElementById(`advice-heading`)

  if (adviceHeading) {
    window.history.replaceState(null, ``, `#advice`)
    adviceHeading.scrollIntoView({ behavior: `smooth`, block: `start` })
  }
}

export default function Game() {
  const [state, dispatch] = React.useReducer(reducer, initialState)
  const answerCount = state.filter(Boolean).length
  const noCount = state.filter((i) => i === `no`).length
  return (
    <Layout>
      <div sx={{ maxWidth: `1280px`, mx: `auto`, fontSize: type.body }}>
        <div sx={{ mb: spacing[32] }}>
          <Themed.h5 sx={{ mb: spacing[16], fontSize: type.heading }}>
            What is the request?
          </Themed.h5>
          <Input
            sx={{
              background: `#F5F5F5`,
              px: spacing[12],
              py: spacing[8],
              minHeight: `48px`,
              fontSize: type.body,
              maxWidth: `600px`,
              width: `100%`,
              borderRadius: `2px`,
              outline: 0,
              borderWidth: `0 0 1px`,
              borderColor: `blue`,
              "&:hover": {
                background: lightgray,
              },
            }}
          />
          <label sx={{ fontSize: type.body, ml: spacing[12] }}>
            A description of the request.
          </label>
        </div>
        <div
          sx={{
            display: `flex`,
            flexDirection: [`column`, `column`, `row`],
            alignItems: `flex-start`,
            gap: [spacing[32], spacing[32], spacing[48]],
          }}
        >
          <div sx={{ flex: 1, minWidth: 0, width: `100%` }}>
            <Themed.h5 sx={{ mb: spacing[16], fontSize: type.heading }}>
              Mark "yes" or "no" for each question.
            </Themed.h5>
            <ProgressIndicator
              answerCount={answerCount}
              totalQuestions={questions.length}
            />
            <div>
              {questions.map((question, i) => (
                <YesNoQuestion
                  key={`question-${i}`}
                  state={state[i]}
                  index={i}
                  dispatch={dispatch}
                  question={question}
                />
              ))}
            </div>
            {answerCount > 0 && (
              <a
                href="#advice"
                onClick={scrollToAdvice}
                sx={{
                  display: [`inline-flex`, `none`],
                  alignItems: `center`,
                  minHeight: `44px`,
                  mt: spacing[8],
                  px: spacing[8],
                  color: teal.primary,
                  fontWeight: `bold`,
                  fontSize: type.body,
                  textDecoration: `none`,
                  borderBottom: `${spacing[2]} solid currentColor`,
                }}
              >
                Read the advice ↓
              </a>
            )}
          </div>
          <div
            id="advice"
            sx={{
              flex: 1,
              minWidth: 0,
              width: `100%`,
            }}
          >
            <Themed.h5
              id="advice-heading"
              sx={{
                mb: spacing[16],
                scrollMarginTop: spacing[48],
                fontSize: type.heading,
              }}
            >
              Read the advice here and consider following it.
            </Themed.h5>
            {directives.map((d, i) => {
              const isSelected = answerCount > 0 && i === Math.min(noCount, 7)
              return (
                <Themed.p
                  key={`directive-${i}`}
                  sx={{
                    m: 0,
                    p: spacing[8],
                    lineHeight: 1.4,
                    borderRadius: `2px`,
                    paddingLeft: isSelected ? spacing[12] : spacing[8],
                    borderLeft: isSelected
                      ? `3px solid ${teal.primary}`
                      : `inherit`,
                    fontSize: type.body,
                    fontWeight: isSelected ? `bold` : `inherit`,
                    background: isSelected ? teal.pale : `none`,
                    color: isSelected ? teal.primary : `inherit`,
                  }}
                >
                  {d}
                </Themed.p>
              )
            })}
          </div>
        </div>
      </div>
    </Layout>
  )
}
