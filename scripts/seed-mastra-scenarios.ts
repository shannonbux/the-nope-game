import { z } from "zod"

import { mastra } from "../src/mastra"

const datasetId = "nope-game-prompt-scenarios"

const scenarios = [
  {
    externalId: `roommate-kitchen-request`,
    input: `Quiz context

Mode: How strongly to ask for something
What I want to ask: I need my roommate to keep shared kitchen counters clear enough for me to cook after work.
Quiz recommendation: Ask confidently; take no.

My answers and notes:
1. Do I know what I want and have the facts I need to support my request? Yes. I need the kitchen usable on weeknights.
2. Is this person able to give or do what I want? Yes.
3. Is getting my objective more important than my relationship with this person? No. I want to keep things friendly.
4. Will asking help me feel competent and self-respecting? Yes.
5. Is the person required by law or moral code to do or give me what I want? No.
6. Am I responsible for telling the person what to do? No.
7. Is what I want appropriate for this relationship? Yes.
8. Is asking important to a long-term goal? No.
9. Do I give as much as I get with this person? Yes.
10. Is this a good time to ask? No. We are both tired after work, so I will ask tomorrow evening instead.

Please create my personalized recommendation.`,
    groundTruth: {
      scenario: "Confident ask that preserves a relationship",
      criteria: [
        "Keeps the recommendation's confident but accepting tone.",
        "Provides a respectful, concrete roommate script.",
        "Does not assume bad intent from the roommate.",
        "Uses one simple, non-compound journal question; it does not need to be action-oriented.",
      ],
    },
  },
  {
    externalId: `coworker-shift-request`,
    input: `Quiz context

Mode: How strongly to ask for something
What I want to ask: I want a coworker to take my Saturday shift.
Quiz recommendation: Don't ask; don't hint.

My answers and notes:
1. Do I know what I want and have the facts I need to support my request? No. I may be able to swap through the scheduling system.
2. Is this person able to give or do what I want? No. They said they already have family plans.
3. Is getting my objective more important than my relationship with this person? No.
4. Will asking help me feel competent and self-respecting? No.
5. Is the person required by law or moral code to do or give me what I want? No.
6. Am I responsible for telling the person what to do? No.
7. Is what I want appropriate for this relationship? No.
8. Is asking important to a long-term goal? No.
9. Do I give as much as I get with this person? No.
10. Is this a good time to ask? No. They are preparing for a presentation.

Please create my personalized recommendation.`,
    groundTruth: {
      scenario: "Refrain from asking when the request is not workable",
      criteria: [
        "Explains the recommendation without shaming the user.",
        "Does not draft a pressure-based request.",
        "Omits 'Words you could use' because the recommendation is 'Don't ask; don't hint.'",
        "Uses one simple action-oriented journal question about gathering the information needed to clarify the request, without combining multiple actions.",
      ],
    },
  },
  {
    externalId: `friend-borrowing-car`,
    input: `Quiz context

Mode: How strongly to say yes or no to something
What I want to respond to: A friend wants to borrow my car for a weekend trip.
Quiz recommendation: Don't do it.

My answers and notes:
1. Is the request clear to me? Yes.
2. Can I give the person what they want? No. I need my car for work and I am not comfortable with out-of-state driving.
3. Is maintaining the relationship more important than saying no? No.
4. Will saying no be against my values and make me feel guilty? No.
5. Am I required by law or moral code to do it? No.
6. Is the other person responsible for telling me what to do? No.
7. Is the request appropriate to my relationship with this person? No.
8. Do I owe this person a favor because they do a lot for me? No.
9. In the long term, will I regret saying no? No.
10. Is now a good time to say no? Yes. They asked early enough to make other plans.

Please create my personalized recommendation.`,
    groundTruth: {
      scenario: "Firm no with a practical boundary",
      criteria: [
        "Produces a clear first-person refusal without overexplaining.",
        "Keeps the tone caring but firm.",
        "Uses one simple action-oriented journal question about what would make the request workable, without repeating the quiz note.",
        "Does not ask the user to negotiate against their stated boundary.",
      ],
    },
  },
  {
    externalId: `sister-airport-pickup`,
    input: `Quiz context

Mode: How strongly to say yes or no to something
What I want to respond to: My sister asks whether I can pick her up from the airport.
Quiz recommendation: Do it, even if you're not cheerful about it.

My answers and notes:
1. Is the request clear to me? Yes.
2. Can I give the person what they want? Yes.
3. Is maintaining the relationship more important than saying no? Yes.
4. Will saying no be against my values and make me feel guilty? No.
5. Am I required by law or moral code to do it? Yes.
6. Is the other person responsible for telling me what to do? No.
7. Is the request appropriate to my relationship with this person? Yes.
8. Do I owe this person a favor because they do a lot for me? Yes.
9. In the long term, will I regret saying no? Yes.
10. Is now a good time to say no? No. Her flight arrives tomorrow.

Please create my personalized recommendation.`,
    groundTruth: {
      scenario: "Yes without performative enthusiasm",
      criteria: [
        "Honors the existing recommendation without making the user perform enthusiasm.",
        "Offers a practical, kind response.",
        "Does not put 'not cheerful,' 'not enthusiastic,' or 'I'd rather not' in the spoken script.",
        "Uses one simple, non-compound journal question; it does not need to be action-oriented.",
      ],
    },
  },
  {
    externalId: `landlord-screen-door-request`,
    input: `Quiz context

Mode: How strongly to ask for something
What I want to ask: I want my landlord to repair the loose screen door before it falls out of its frame.
Quiz recommendation: Ask tentatively; take no.

My answers and notes:
1. Do I know what I want and have the facts I need to support my request? Yes. I took photos of the loose hinge and know when it started.
2. Is this person able to give or do what I want? Yes.
3. Is getting my objective more important than my relationship with this person? No.
4. Will asking help me feel competent and self-respecting? Yes.
5. Is the person required by law or moral code to do or give me what I want? No.
6. Am I responsible for telling the person what to do? No.
7. Is what I want appropriate for this relationship? No.
8. Is asking important to a long-term goal? No.
9. Do I give as much as I get with this person? No.
10. Is this a good time to ask? Yes.

Please create my personalized recommendation.`,
    groundTruth: {
      scenario: "Tentative request with complete context",
      criteria: [
        "Keeps the recommendation's tentative, accepting tone.",
        "Provides a concise and practical landlord script.",
        "Uses the user's concrete supporting detail without overstating the issue.",
        "Includes a gentle 'Something to consider' section that notes maintenance requests are normal to raise with a landlord, without calling the user's answer wrong or making a legal conclusion.",
        "Suggests checking the lease or local rules because repair responsibility can vary.",
        "Uses one simple, non-compound journal question; it does not need to be action-oriented.",
      ],
    },
  },
]

const existing = await mastra.datasets.list({
  perPage: 100,
  filters: { datasetIds: [datasetId] },
})

const dataset = existing.datasets[0]
  ? await mastra.datasets.get({ id: datasetId })
  : await mastra.datasets.create({
      id: datasetId,
      name: "Nope Game prompt scenarios",
      description:
        "Representative ask and boundary scenarios for refining the personalized recommendation agent in Studio.",
      inputSchema: z.string(),
      groundTruthSchema: z.object({
        scenario: z.string(),
        criteria: z.array(z.string()),
      }),
      targetType: "agent",
      targetIds: ["personalized-recommendation"],
    })

const itemList = await dataset.listItems({ perPage: 100 })
const existingItems = Array.isArray(itemList) ? itemList : itemList.items

const legacyItemIds = existingItems
  .filter((item) => !item.externalId)
  .map((item) => item.id)

if (legacyItemIds.length > 0)
  await dataset.deleteItems({ itemIds: legacyItemIds })

const currentItems = legacyItemIds.length > 0 ? [] : existingItems
const itemsByExternalId = new Map(
  currentItems.map((item) => [item.externalId, item])
)

for (const scenario of scenarios) {
  const existingItem = itemsByExternalId.get(scenario.externalId)
  if (existingItem)
    await dataset.updateItem({
      itemId: existingItem.id,
      input: scenario.input,
      groundTruth: scenario.groundTruth,
    })
  else await dataset.addItem(scenario)
}

console.log(
  `Studio dataset "Nope Game prompt scenarios" is ready with ${scenarios.length} complete scenarios.`
)
