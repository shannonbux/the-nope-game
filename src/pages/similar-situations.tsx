/** @jsxImportSource theme-ui */
import React from "react"
import { Link } from "@tanstack/react-router"

const colors = {
  text: `#333333`,
  blue: `#2C5985`,
  bluePale: `rgba(47, 103, 144, 0.1)`,
  gray: `#DCDCDC`,
}

type Situation = {
  title: string
  situation: string
  why: string
}

type Recommendation = {
  label: string
  examples: Situation[]
}

type LibrarySection = {
  title: string
  description: string
  recommendations: Recommendation[]
}

const librarySections: LibrarySection[] = [
  {
    title: `When you are deciding how strongly to ask`,
    description: `Examples of requests and the level of persistence that may fit them.`,
    recommendations: [
      {
        label: `Don’t ask; don’t hint.`,
        examples: [
          {
            title: `A coworker’s already-full weekend`,
            situation: `Someone hopes a coworker can take a shift, but the coworker has already said they have family plans.`,
            why: `The person cannot reasonably give what is being asked for, so pursuing it further would not be useful.`,
          },
        ],
      },
      {
        label: `Hint indirectly; take no.`,
        examples: [
          {
            title: `A casual invitation`,
            situation: `Someone would enjoy company at a neighborhood event but knows their friend has had a demanding week.`,
            why: `A light opening gives the friend room to opt in without creating pressure.`,
          },
        ],
      },
      {
        label: `Hint openly; take no.`,
        examples: [
          {
            title: `A shared project`,
            situation: `A student could use feedback on a draft from a classmate who is also busy with finals.`,
            why: `The need can be named clearly while leaving the classmate fully free to decline.`,
          },
        ],
      },
      {
        label: `Ask tentatively; take no.`,
        examples: [
          {
            title: `A landlord repair request`,
            situation: `A tenant notices a loose screen door and asks their landlord whether it could be looked at.`,
            why: `The request is reasonable, but the timing and process may be outside the tenant’s control.`,
          },
        ],
      },
      {
        label: `Ask gracefully, but take no.`,
        examples: [
          {
            title: `A favor from a friend`,
            situation: `Someone asks a friend for a ride to an appointment after checking that the friend has access to a car.`,
            why: `The request is direct and appropriate, while the friend’s own plans still matter.`,
          },
        ],
      },
      {
        label: `Ask confidently; take no.`,
        examples: [
          {
            title: `Clear kitchen expectations`,
            situation: `A roommate asks to keep shared counters clear enough to cook on weeknights.`,
            why: `The request is specific, tied to a shared space, and compatible with keeping the relationship respectful.`,
          },
        ],
      },
      {
        label: `Ask confidently; resist no.`,
        examples: [
          {
            title: `A delayed work reimbursement`,
            situation: `An employee follows up with payroll about an expense reimbursement that was approved but has not arrived.`,
            why: `The person has a clear basis for asking and may need to follow up once rather than dropping it immediately.`,
          },
        ],
      },
      {
        label: `Ask firmly; resist no.`,
        examples: [
          {
            title: `Accessible meeting materials`,
            situation: `An attendee asks an event organizer for the accessible format that was promised during registration.`,
            why: `The request is concrete and important enough to state firmly if it is initially overlooked.`,
          },
        ],
      },
      {
        label: `Ask firmly; insist; negotiate, keep trying.`,
        examples: [
          {
            title: `A serious housing repair`,
            situation: `A tenant reports a water leak that is damaging the ceiling and follows up when the first repair date falls through.`,
            why: `The problem is significant, documented, and may require a clear record and continued follow-through.`,
          },
        ],
      },
      {
        label: `Don't take no for an answer.`,
        examples: [
          {
            title: `An immediate safety concern`,
            situation: `A person needs urgent help after a dangerous condition is ignored by the party responsible for addressing it.`,
            why: `Safety can require escalating through appropriate emergency or formal channels rather than accepting an unsafe refusal.`,
          },
        ],
      },
    ],
  },
  {
    title: `When you are deciding how strongly to say yes or no`,
    description: `Examples of responses to another person’s request.`,
    recommendations: [
      {
        label: `Do it without being asked.`,
        examples: [
          {
            title: `Helping with a shared task`,
            situation: `Someone sees their housemate struggling to bring in groceries and has the time and ability to help.`,
            why: `The favor is small, appropriate, and aligns with how the people support each other.`,
          },
        ],
      },
      {
        label: `Don’t complain; do it cheerfully.`,
        examples: [
          {
            title: `A small family favor`,
            situation: `A sibling asks for a ride to a nearby appointment during a free afternoon.`,
            why: `The request is manageable and helping supports a relationship the person values.`,
          },
        ],
      },
      {
        label: `Do it, even if you’re not cheerful about it.`,
        examples: [
          {
            title: `An airport pickup`,
            situation: `A sister asks for a ride from the airport, and the person can manage it even though it is inconvenient.`,
            why: `The request is clear and doable, and the person values showing up for the relationship without needing to perform enthusiasm.`,
          },
        ],
      },
      {
        label: `Do it, but show that you’d rather not.`,
        examples: [
          {
            title: `Taking on an extra errand`,
            situation: `A friend needs a last-minute favor that the person can do, but it disrupts an already busy evening.`,
            why: `Agreeing can be generous while still making the inconvenience visible for future planning.`,
          },
        ],
      },
      {
        label: `Say you’d rather not, but do it gracefully.`,
        examples: [
          {
            title: `A recurring favor`,
            situation: `A neighbor asks again for help with a task they could reasonably arrange themselves.`,
            why: `The person may choose to help this time while naming that it cannot become an expectation.`,
          },
        ],
      },
      {
        label: `Say no firmly, but reconsider.`,
        examples: [
          {
            title: `A request during a packed week`,
            situation: `A friend asks to borrow a car for a weekend when the person expects to need it for work.`,
            why: `No is the workable answer now, though a different date or detail could change the situation.`,
          },
        ],
      },
      {
        label: `Say no confidently; resist saying yes.`,
        examples: [
          {
            title: `An unwanted volunteer role`,
            situation: `A parent is repeatedly asked to lead a school activity that does not fit their capacity.`,
            why: `The request is not a good fit, and pressure from others should not turn it into an obligation.`,
          },
        ],
      },
      {
        label: `Say no firmly; resist saying yes.`,
        examples: [
          {
            title: `A boundary around personal property`,
            situation: `An acquaintance asks to borrow expensive equipment after returning it late in the past.`,
            why: `The person has a clear reason to protect the boundary, even if the acquaintance persists.`,
          },
        ],
      },
      {
        label: `Don’t do it.`,
        examples: [
          {
            title: `A request that conflicts with a core need`,
            situation: `A friend asks to borrow a car for an out-of-state trip when the owner needs it for work and is not comfortable with the plan.`,
            why: `The request is not workable and saying yes would create a meaningful cost for the person.`,
          },
        ],
      },
    ],
  },
]

function RecommendationAccordion({
  recommendation,
}: {
  recommendation: Recommendation
}) {
  const [isOpen, setIsOpen] = React.useState(false)
  const panelId = React.useId()
  const buttonId = React.useId()

  return (
    <section
      sx={{
        borderBottom: `1px solid ${colors.gray}`,
        width: `100%`,
      }}
    >
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        id={buttonId}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
        sx={{
          alignItems: `center`,
          background: `transparent`,
          border: 0,
          color: colors.text,
          cursor: `pointer`,
          display: `flex`,
          fontFamily: `inherit`,
          fontSize: `16px`,
          fontWeight: 700,
          justifyContent: `space-between`,
          lineHeight: `21.28px`,
          minHeight: `52px`,
          p: `12px 0`,
          textAlign: `left`,
          width: `100%`,
          WebkitTapHighlightColor: `transparent`,
          "&:active": { background: colors.bluePale },
        }}
      >
        <span>{recommendation.label}</span>
        <span
          aria-hidden="true"
          sx={{
            color: colors.blue,
            flex: `0 0 auto`,
            fontSize: `22px`,
            fontWeight: 400,
            lineHeight: 1,
            ml: `16px`,
            transform: isOpen ? `rotate(45deg)` : `rotate(0deg)`,
            transition: `transform 120ms ease-out`,
          }}
        >
          +
        </span>
      </button>
      {isOpen && (
        <div
          aria-labelledby={buttonId}
          id={panelId}
          sx={{
            display: `flex`,
            flexDirection: `column`,
            gap: `12px`,
            pb: `16px`,
          }}
        >
          {recommendation.examples.map((example) => (
            <article
              key={example.title}
              sx={{
                borderLeft: `2px solid ${colors.blue}`,
                display: `flex`,
                flexDirection: `column`,
                gap: `4px`,
                pl: `12px`,
              }}
            >
              <h3
                sx={{
                  fontSize: `16px`,
                  lineHeight: `21.28px`,
                  m: 0,
                }}
              >
                {example.title}
              </h3>
              <p sx={{ fontSize: `16px`, lineHeight: `21.28px`, m: 0 }}>
                {example.situation}
              </p>
              <p sx={{ fontSize: `16px`, lineHeight: `21.28px`, m: 0 }}>
                <strong>Why it may fit: </strong>
                {example.why}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default function SimilarSituations() {
  const returnToLastGameScreen = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (
      typeof window === `undefined` ||
      !window.sessionStorage.getItem(`nope-game-v2-return-state`)
    )
      return

    event.preventDefault()
    window.history.back()
  }

  return (
    <main
      sx={{
        background: `#FFFFFF`,
        boxSizing: `border-box`,
        color: colors.text,
        fontSize: `16px`,
        lineHeight: `21.28px`,
        margin: `0 auto`,
        maxWidth: `640px`,
        minHeight: `100vh`,
        px: `16px`,
        py: `24px`,
      }}
    >
      <Link
        to="/game"
        onClick={returnToLastGameScreen}
        sx={{
          color: colors.blue,
          display: `inline-block`,
          fontSize: `16px`,
          lineHeight: `21.28px`,
          mb: `24px`,
        }}
      >
        ← Back to the game
      </Link>
      <header sx={{ mb: `32px` }}>
        <h1
          sx={{
            color: `#000000`,
            fontSize: `24px`,
            lineHeight: `31.92px`,
            m: 0,
          }}
        >
          See similar situations
        </h1>
        <p sx={{ m: `12px 0 0` }}>
          These examples are illustrations, not rules. Your circumstances and
          answers determine what fits your situation.
        </p>
      </header>
      {librarySections.map((section) => (
        <section key={section.title} sx={{ mb: `32px` }}>
          <h2
            sx={{
              color: `#000000`,
              fontSize: `21px`,
              lineHeight: `27.93px`,
              m: 0,
            }}
          >
            {section.title}
          </h2>
          <p sx={{ m: `8px 0 16px` }}>{section.description}</p>
          <div sx={{ borderTop: `1px solid ${colors.gray}` }}>
            {section.recommendations.map((recommendation) => (
              <RecommendationAccordion
                key={recommendation.label}
                recommendation={recommendation}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
