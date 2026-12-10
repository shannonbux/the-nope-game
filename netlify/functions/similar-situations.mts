import { z } from "zod"

import { similarSituationsAgent } from "../../src/mastra/agents/similar-situations"

const askRecommendations = [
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

const answerRecommendations = [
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

function createSimilarSituationsSchema(recommendations: string[]) {
  return z.object({
    sameRecommendedAnswer: z
      .array(
        z.object({
          situation: z.string().min(1),
          title: z.string().min(1),
          whySameRecommendation: z.string().min(1),
        })
      )
      .length(3),
    similarScenarioWithDifferentAnswer: z.object({
      keyDifferences: z.array(z.string().min(1)).min(1).max(2),
      recommendation: z
        .string()
        .refine((value) => recommendations.includes(value)),
      situation: z.string().min(1),
      title: z.string().min(1),
      whyDifferent: z.string().min(1),
    }),
  })
}

type SimilarSituationsRequest = {
  context?: unknown
}

function parseGeneratedJson(text: string) {
  const codeFence = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  return JSON.parse(codeFence?.[1] ?? text) as unknown
}

export default async (request: Request) => {
  if (request.method !== `POST`)
    return Response.json({ error: `Method not allowed.` }, { status: 405 })

  let body: SimilarSituationsRequest

  try {
    body = (await request.json()) as SimilarSituationsRequest
  } catch {
    return Response.json({ error: `Invalid request body.` }, { status: 400 })
  }

  if (typeof body.context !== `string` || body.context.trim().length === 0)
    return Response.json(
      { error: `Completed quiz context is required.` },
      { status: 400 }
    )

  if (body.context.length > 12_000)
    return Response.json(
      { error: `Completed quiz context is too long.` },
      { status: 413 }
    )

  try {
    const response = await similarSituationsAgent.generate(body.context)
    const recommendations = body.context.includes(
      `Mode: How strongly to ask for something`
    )
      ? askRecommendations
      : answerRecommendations
    const scenarios = createSimilarSituationsSchema(recommendations).parse(
      parseGeneratedJson(response.text)
    )
    return Response.json({ scenarios })
  } catch {
    return Response.json(
      {
        error: `We couldn’t create similar situations right now. Please try again.`,
      },
      { status: 503 }
    )
  }
}
