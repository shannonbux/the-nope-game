import { personalizedRecommendationAgent } from "../../src/mastra/agents/personalized-recommendation"

type RecommendationRequest = {
  prompt?: unknown
}

export default async (request: Request) => {
  if (request.method !== `POST`)
    return Response.json({ error: `Method not allowed.` }, { status: 405 })

  let body: RecommendationRequest

  try {
    body = (await request.json()) as RecommendationRequest
  } catch {
    return Response.json({ error: `Invalid request body.` }, { status: 400 })
  }

  if (typeof body.prompt !== `string` || body.prompt.trim().length === 0)
    return Response.json(
      { error: `A quiz response is required.` },
      { status: 400 }
    )

  if (body.prompt.length > 12_000)
    return Response.json(
      { error: `Quiz response is too long.` },
      { status: 413 }
    )

  try {
    const response = await personalizedRecommendationAgent.generate(body.prompt)
    return Response.json({ recommendation: response.text })
  } catch {
    return Response.json(
      {
        error: `We couldn’t create your personalized recommendation right now. Please try again.`,
      },
      { status: 503 }
    )
  }
}
