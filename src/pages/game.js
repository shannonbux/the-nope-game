/** @jsx jsx */
import React from "react"
import { jsx } from "theme-ui"

import checkNo from "../images/nopegame-v2/check-no.svg"
import checkYes from "../images/nopegame-v2/check-yes.svg"
import arrowLeft from "../images/nopegame-v2/arrow-left.svg"
import arrowRight from "../images/nopegame-v2/arrow-right.svg"
import scalePointer from "../images/nopegame-v2/scale-pointer.svg"

const colors = {
  text: `#333333`,
  blue: `#2C5985`,
  bluePale: `rgba(47, 103, 144, 0.1)`,
  purple: `#392880`,
  purplePale: `#F1EDFF`,
  magenta: `#5C1873`,
  magentaPale: `#FAEBFF`,
  gray: `#DCDCDC`,
}

const questions = [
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
  { prompt: `Is now a good time to say no?` },
]

function Icon({ src, alt = `` }) {
  return <img src={src} alt={alt} sx={{ display: `block` }} />
}

function ActionButton({ children, direction, onClick, disabled = false }) {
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
        color: colors.blue,
        cursor: disabled ? `not-allowed` : `pointer`,
        display: `inline-flex`,
        fontFamily: `inherit`,
        fontSize: `16px`,
        gap: `8px`,
        height: `44px`,
        lineHeight: `21.28px`,
        opacity: disabled ? 0.45 : 1,
        px: `8px`,
        py: `2px`,
        WebkitTapHighlightColor: `transparent`,
        "&:active": disabled ? {} : { background: `rgba(47, 103, 144, 0.18)` },
      }}
    >
      {direction === `back` && <Icon src={icon} />}
      <span>{children}</span>
      {direction === `next` && <Icon src={icon} />}
    </button>
  )
}

function ChoiceButton({ children, value, selected, compact, onClick }) {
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
        background: palette.background,
        border: `0.5px solid ${palette.color}`,
        borderRadius: `2px`,
        color: palette.color,
        cursor: `pointer`,
        display: `inline-flex`,
        fontFamily: `inherit`,
        fontSize: `16px`,
        gap: `8px`,
        height: `44px`,
        justifyContent: `center`,
        lineHeight: `21.28px`,
        px: `8px`,
        py: `2px`,
        width: compact ? (isYes ? `67px` : `65px`) : `88px`,
        WebkitTapHighlightColor: `transparent`,
        "&:active": { background: isYes ? `#E8E2FF` : `#F4E0FB` },
      }}
    >
      <span>{children}</span>
      <span
        sx={{
          alignItems: `center`,
          display: `flex`,
          justifyContent: `flex-end`,
          pr: `2px`,
        }}
      >
        <Icon src={selected ? palette.icon : checkYes} />
      </span>
    </button>
  )
}

function Screen({ children, hasScale = false }) {
  return (
    <main
      sx={{
        alignItems: `flex-start`,
        background: `#FFFFFF`,
        boxSizing: `border-box`,
        color: colors.text,
        display: `flex`,
        flexDirection: `column`,
        fontSize: `16px`,
        gap: `24px`,
        minHeight: `852px`,
        position: `relative`,
        px: `16px`,
        py: `16px`,
        width: `393px`,
        maxWidth: `100%`,
      }}
    >
      {children}
      {hasScale && <Scale />}
    </main>
  )
}

function Heading({ children }) {
  return (
    <h1
      sx={{
        color: `#000000`,
        fontSize: `21px`,
        fontWeight: 700,
        lineHeight: `27.93px`,
        m: 0,
      }}
    >
      {children}
    </h1>
  )
}

function Progress({ completed }) {
  return (
    <div
      aria-label={`${completed} of ${questions.length} questions completed`}
      sx={{ display: `flex`, gap: `2px`, height: `4px`, width: `100%` }}
    >
      {questions.map((_, index) => (
        <span
          key={index}
          sx={{
            background: index < completed ? colors.blue : colors.gray,
            borderRadius: `4px`,
            flex: 1,
          }}
        />
      ))}
    </div>
  )
}

function Scale() {
  return (
    <div
      aria-label="Advice scale from Yes to No"
      sx={{ bottom: `12px`, left: `16px`, position: `absolute`, right: `16px` }}
    >
      <div
        sx={{
          background: `linear-gradient(90deg, #D5CBFF, #F0C3FF)`,
          borderRadius: `4px`,
          height: `4px`,
          position: `relative`,
        }}
      >
        <span
          sx={{
            left: `50%`,
            position: `absolute`,
            top: `-8px`,
            transform: `translateX(-50%) scaleY(-1)`,
          }}
        >
          <Icon src={scalePointer} />
        </span>
      </div>
      <div
        sx={{
          display: `flex`,
          fontSize: `16px`,
          justifyContent: `space-between`,
          lineHeight: `21.28px`,
          mt: `12px`,
        }}
      >
        <span>Yes</span>
        <span>Maybe</span>
        <span>No</span>
      </div>
    </div>
  )
}

function ExploreScreen({ mode, setMode, onNext }) {
  const modes = [
    {
      id: `ask`,
      label: `How strongly to ask for something`,
      color: colors.purple,
      background: colors.purplePale,
    },
    {
      id: `answer`,
      label: `How strongly to say yes or no to something`,
      color: colors.magenta,
      background: colors.magentaPale,
    },
  ]
  return (
    <Screen>
      <Heading>What do you want to explore?</Heading>
      <div
        sx={{
          alignItems: `flex-start`,
          display: `flex`,
          flexDirection: `column`,
          gap: `12px`,
        }}
      >
        {modes.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
            sx={{
              background: item.background,
              border: `0.5px solid ${item.color}`,
              borderRadius: `2px`,
              color: item.color,
              alignItems: `center`,
              cursor: `pointer`,
              display: `inline-flex`,
              fontFamily: `inherit`,
              fontSize: `16px`,
              gap: `8px`,
              height: `44px`,
              lineHeight: `21.28px`,
              px: `12px`,
              py: `2px`,
              textAlign: `left`,
              whiteSpace: `nowrap`,
              WebkitTapHighlightColor: `transparent`,
              width: item.id === `ask` ? `301px` : `362px`,
              "&:active": { filter: `brightness(0.96)` },
            }}
          >
            <span>{item.label}</span>
            <span
              sx={{
                alignItems: `center`,
                display: `flex`,
                justifyContent: `flex-end`,
                pr: `2px`,
              }}
            >
              <Icon src={checkYes} />
            </span>
          </button>
        ))}
      </div>
      <ActionButton direction="next" onClick={onNext}>
        Next
      </ActionButton>
    </Screen>
  )
}

function RequestScreen({ request, setRequest, onNext }) {
  return (
    <Screen>
      <Heading>What is the request?</Heading>
      <div
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: `4px`,
          width: `100%`,
        }}
      >
        <textarea
          aria-label="Request description"
          value={request}
          onChange={(event) => setRequest(event.target.value)}
          sx={{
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
            resize: `none`,
            width: `100%`,
          }}
        />
        <span
          sx={{
            color: colors.text,
            fontFamily: `"Open Sans", sans-serif`,
            fontSize: `10px`,
            lineHeight: `14.5px`,
          }}
        >
          A description of the request.
        </span>
      </div>
      <ActionButton direction="next" onClick={onNext}>
        Next
      </ActionButton>
    </Screen>
  )
}

function QuestionScreen({
  answers,
  index,
  request,
  onAnswer,
  onBack,
  onNext,
  onEdit,
}) {
  const question = questions[index]
  const answer = answers[index]
  const requestSummary =
    request ||
    `My coworker wants me to water her plants while she’s out of town.`
  return (
    <Screen hasScale>
      <Progress completed={answers.filter(Boolean).length} />
      <p sx={{ fontSize: `12px`, lineHeight: `17.4px`, m: 0, width: `100%` }}>
        <strong>Request: </strong>
        {requestSummary}
        {` `}
        <button
          type="button"
          onClick={onEdit}
          sx={{
            background: `none`,
            border: 0,
            color: `inherit`,
            cursor: `pointer`,
            font: `inherit`,
            p: 0,
            textDecoration: `underline`,
          }}
        >
          Edit
        </button>
      </p>
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: `16px`,
          width: `100%`,
        }}
      >
        <p sx={{ fontSize: `16px`, lineHeight: `21.28px`, m: 0 }}>
          {question.prompt}
        </p>
        <div sx={{ display: `flex`, gap: `12px` }}>
          <ChoiceButton
            value="yes"
            selected={answer === `yes`}
            compact={Boolean(answer)}
            onClick={() => onAnswer(`yes`)}
          >
            Yes
          </ChoiceButton>
          <ChoiceButton
            value="no"
            selected={answer === `no`}
            compact={Boolean(answer)}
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
            <p
              sx={{
                fontFamily: `"Open Sans", sans-serif`,
                fontSize: `12px`,
                lineHeight: `16px`,
                m: 0,
              }}
            >
              <strong>Note: </strong>
              {question.note}
            </p>
          </div>
        )}
      </section>
      {answer ? (
        <div
          sx={{
            display: `flex`,
            justifyContent: `space-between`,
            width: `100%`,
          }}
        >
          <ActionButton
            direction="back"
            onClick={onBack}
            disabled={index === 0}
          >
            Back
          </ActionButton>
          <ActionButton direction="next" onClick={onNext}>
            Next
          </ActionButton>
        </div>
      ) : (
        <ActionButton direction="next" onClick={onNext}>
          Next
        </ActionButton>
      )}
    </Screen>
  )
}

export default function Game() {
  const [screen, setScreen] = React.useState(`explore`)
  const [mode, setMode] = React.useState(``)
  const [request, setRequest] = React.useState(``)
  const [questionIndex, setQuestionIndex] = React.useState(0)
  const [answers, setAnswers] = React.useState(() =>
    Array(questions.length).fill(null)
  )

  const setAnswer = (answer) => {
    setAnswers((current) => {
      const next = [...current]
      next[questionIndex] = next[questionIndex] === answer ? null : answer
      return next
    })
  }

  if (screen === `explore`)
    return (
      <ExploreScreen
        mode={mode}
        setMode={setMode}
        onNext={() => setScreen(`request`)}
      />
    )
  if (screen === `request`)
    return (
      <RequestScreen
        request={request}
        setRequest={setRequest}
        onNext={() => setScreen(`question`)}
      />
    )
  return (
    <QuestionScreen
      answers={answers}
      index={questionIndex}
      request={request}
      onAnswer={setAnswer}
      onBack={() => setQuestionIndex((current) => Math.max(0, current - 1))}
      onNext={() =>
        setQuestionIndex((current) =>
          Math.min(questions.length - 1, current + 1)
        )
      }
      onEdit={() => setScreen(`request`)}
    />
  )
}
