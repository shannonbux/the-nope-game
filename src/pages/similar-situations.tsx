/** @jsxImportSource theme-ui */
import React from "react"
import Spinner from "react-spinkit"
import { Link } from "@tanstack/react-router"

import {
  readSimilarSituationsCache,
  type DifferentRecommendationScenario,
  type SimilarScenario,
  type SimilarSituationsCache,
  type SimilarSituationsResult,
  writeSimilarSituationsCache,
} from "../game/similar-situations"
import { colors, desktopMedia, spacing, typography } from "../game/ui-tokens"

const returnStateStorageKey = `nope-game-v2-return-state`

type LoadState = `error` | `loading` | `missing` | `ready`

function ScenarioCard({ scenario }: { scenario: SimilarScenario }) {
  return (
    <article
      sx={{
        borderLeft: `2px solid ${colors.purple}`,
        display: `flex`,
        flexDirection: `column`,
        gap: spacing.tight,
        pl: spacing.control,
      }}
    >
      <h3
        sx={{
          ...typography.control,
          fontWeight: 700,
          m: 0,
        }}
      >
        {scenario.title}
      </h3>
      <p sx={{ ...typography.body, m: 0 }}>{scenario.situation}</p>
      <p sx={{ ...typography.body, m: 0 }}>
        <strong>Why it may land here: </strong>
        {scenario.whySameRecommendation}
      </p>
    </article>
  )
}

function DifferentScenarioCard({
  scenario,
}: {
  scenario: DifferentRecommendationScenario
}) {
  return (
    <article
      sx={{
        borderLeft: `2px solid ${colors.purple}`,
        display: `flex`,
        flexDirection: `column`,
        gap: spacing.tight,
        pl: spacing.control,
      }}
    >
      <h3
        sx={{
          ...typography.control,
          fontWeight: 700,
          m: 0,
        }}
      >
        {scenario.title}
      </h3>
      <p sx={{ ...typography.body, m: 0 }}>{scenario.situation}</p>
      <p sx={{ ...typography.body, m: 0 }}>
        <strong>Different recommendation: </strong>
        {scenario.recommendation}
      </p>
      <ul sx={{ m: 0, pl: `20px` }}>
        {scenario.keyDifferences.map((difference) => (
          <li key={difference} sx={typography.body}>
            {difference}
          </li>
        ))}
      </ul>
      <p sx={{ ...typography.body, m: 0 }}>
        <strong>Why it differs: </strong>
        {scenario.whyDifferent}
      </p>
    </article>
  )
}

function SimilarSituationsContent({
  scenarios,
}: {
  scenarios: SimilarSituationsResult
}) {
  return (
    <>
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: spacing.content,
          width: `100%`,
        }}
      >
        <div>
          <h2
            sx={{
              color: `#000000`,
              ...typography.sectionHeading,
              m: 0,
            }}
          >
            Same recommended answer
          </h2>
          <p sx={{ ...typography.body, m: `${spacing.inline} 0 0` }}>
            Different situations can lead to the same answer strength when the
            underlying signals line up.
          </p>
        </div>
        <div
          sx={{
            display: `flex`,
            flexDirection: `column`,
            gap: spacing.content,
          }}
        >
          {scenarios.sameRecommendedAnswer.map((scenario) => (
            <ScenarioCard key={scenario.title} scenario={scenario} />
          ))}
        </div>
      </section>
      <section
        sx={{
          display: `flex`,
          flexDirection: `column`,
          gap: spacing.content,
          width: `100%`,
        }}
      >
        <div>
          <h2
            sx={{
              color: `#000000`,
              ...typography.sectionHeading,
              m: 0,
            }}
          >
            Similar scenario with different answer
          </h2>
          <p sx={{ ...typography.body, m: `${spacing.inline} 0 0` }}>
            A small change in context can change what fits.
          </p>
        </div>
        <DifferentScenarioCard
          scenario={scenarios.similarScenarioWithDifferentAnswer}
        />
      </section>
    </>
  )
}

export default function SimilarSituations() {
  const [cache, setCache] = React.useState<SimilarSituationsCache | null>(
    readSimilarSituationsCache
  )
  const [loadState, setLoadState] = React.useState<LoadState>(() => {
    if (!cache) return `missing`
    return cache.scenarios ? `ready` : `loading`
  })
  const hasRequested = React.useRef(false)

  const requestScenarios = React.useCallback(async () => {
    if (!cache || hasRequested.current) return

    hasRequested.current = true
    setLoadState(`loading`)

    try {
      const response = await fetch(`/api/similar-situations`, {
        body: JSON.stringify({ context: cache.context }),
        headers: { "Content-Type": `application/json` },
        method: `POST`,
      })
      const data = (await response.json()) as {
        scenarios?: SimilarSituationsResult
      }

      if (!response.ok || !data.scenarios)
        throw new Error(`Similar situations request failed.`)

      const nextCache = { ...cache, scenarios: data.scenarios }
      writeSimilarSituationsCache(nextCache)
      setCache(nextCache)
      setLoadState(`ready`)
    } catch {
      setLoadState(`error`)
    }
  }, [cache])

  React.useEffect(() => {
    if (cache && !cache.scenarios) void requestScenarios()
  }, [cache, requestScenarios])

  const returnToLastGameScreen = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (
      typeof window === `undefined` ||
      !window.sessionStorage.getItem(returnStateStorageKey)
    )
      return

    event.preventDefault()
    window.history.back()
  }

  return (
    <main
      sx={{
        background: colors.white,
        boxSizing: `border-box`,
        color: colors.text,
        display: `flex`,
        flexDirection: `column`,
        ...typography.body,
        gap: spacing.page,
        margin: `0 auto`,
        maxWidth: `680px`,
        minHeight: `100vh`,
        px: spacing.content,
        py: spacing.section,
        [desktopMedia]: {
          px: spacing.page,
          py: spacing.desktopPage,
        },
      }}
    >
      <Link
        to="/game"
        onClick={returnToLastGameScreen}
        sx={{
          alignSelf: `flex-start`,
          color: colors.blue,
          ...typography.control,
        }}
      >
        ← Back to the game
      </Link>
      <header>
        <h1
          sx={{
            color: `#000000`,
            ...typography.sectionHeading,
            m: 0,
          }}
        >
          See similar situations
        </h1>
        <p sx={{ ...typography.body, m: `${spacing.control} 0 0` }}>
          These examples are illustrations, not rules. Your circumstances and
          answers determine what fits your situation.
        </p>
      </header>
      {loadState === `loading` && (
        <div
          sx={{ alignItems: `center`, display: `flex`, gap: spacing.inline }}
        >
          <Spinner name="ball-grid-beat" color={colors.purple} fadeIn="none" />
          <p sx={{ m: 0 }}>Finding related situations…</p>
        </div>
      )}
      {loadState === `ready` && cache?.scenarios && (
        <SimilarSituationsContent scenarios={cache.scenarios} />
      )}
      {loadState === `error` && (
        <section
          sx={{
            display: `flex`,
            flexDirection: `column`,
            gap: spacing.control,
          }}
        >
          <p sx={{ m: 0 }}>We couldn’t create similar situations right now.</p>
          <button
            type="button"
            onClick={() => {
              hasRequested.current = false
              void requestScenarios()
            }}
            sx={{
              alignSelf: `flex-start`,
              background: `none`,
              border: 0,
              color: colors.blue,
              cursor: `pointer`,
              fontFamily: `inherit`,
              ...typography.control,
              p: 0,
              textDecoration: `underline`,
              WebkitTapHighlightColor: `transparent`,
            }}
          >
            Try again
          </button>
        </section>
      )}
      {loadState === `missing` && (
        <section
          sx={{
            display: `flex`,
            flexDirection: `column`,
            gap: spacing.control,
          }}
        >
          <p sx={{ m: 0 }}>
            Finish a game first to see examples based on your result.
          </p>
          <Link to="/game" sx={{ alignSelf: `flex-start`, color: colors.blue }}>
            Start the game
          </Link>
        </section>
      )}
    </main>
  )
}
