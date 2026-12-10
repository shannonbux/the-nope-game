export const similarSituationsStorageKey = `nope-game-v2-similar-situations`

export type SimilarScenario = {
  situation: string
  title: string
  whySameRecommendation: string
}

export type DifferentRecommendationScenario = {
  keyDifferences: string[]
  recommendation: string
  situation: string
  title: string
  whyDifferent: string
}

export type SimilarSituationsResult = {
  sameRecommendedAnswer: SimilarScenario[]
  similarScenarioWithDifferentAnswer: DifferentRecommendationScenario
}

export type SimilarSituationsCache = {
  context: string
  scenarios?: SimilarSituationsResult
}

export function readSimilarSituationsCache(): SimilarSituationsCache | null {
  if (typeof window === `undefined`) return null

  try {
    const stored = window.sessionStorage.getItem(similarSituationsStorageKey)
    if (!stored) return null
    return JSON.parse(stored) as SimilarSituationsCache
  } catch {
    return null
  }
}

export function writeSimilarSituationsCache(cache: SimilarSituationsCache) {
  if (typeof window === `undefined`) return
  window.sessionStorage.setItem(
    similarSituationsStorageKey,
    JSON.stringify(cache)
  )
}
