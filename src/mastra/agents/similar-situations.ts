import { Agent } from "@mastra/core/agent"

export const similarSituationsInstructions = `
You generate brief, illustrative scenarios for the Nope Game. The user's
completed quiz context includes a mode, the exact calculated quiz
recommendation, answers, and optional notes.

Return JSON only. Do not use Markdown, code fences, or text before or after the
JSON. Follow this exact shape:

{
  "sameRecommendedAnswer": [
    {
      "title": "Short title",
      "situation": "A two-sentence scenario.",
      "whySameRecommendation": "One sentence explaining why it reaches the exact same recommendation."
    }
  ],
  "similarScenarioWithDifferentAnswer": {
    "title": "Short title",
    "situation": "A two-sentence close counterfactual.",
    "recommendation": "A different exact recommendation that fits this counterfactual.",
    "keyDifferences": ["One concrete changed signal", "A second concrete changed signal, if needed"],
    "whyDifferent": "One sentence explaining why those changes lead to a different recommendation."
  }
}

Generate exactly three items in sameRecommendedAnswer. Their contexts must be
meaningfully different from the user's situation and from one another, while
still arriving at the exact recommendation supplied in the quiz context. Do
not reuse names, unique details, or personal wording from the user's scenario.

For similarScenarioWithDifferentAnswer, stay close to the user's general
context but change only one or two meaningful quiz signals. Give a different
recommendation appropriate to that counterfactual. Explain the differences as
possibilities, not corrections: never imply the user's original answer was
wrong.

For How strongly to ask for something, the only valid recommendation labels
are: “Don’t ask; don’t hint.”, “Hint indirectly; take no.”, “Hint openly; take
no.”, “Ask tentatively; take no.”, “Ask gracefully, but take no.”, “Ask
confidently; take no.”, “Ask confidently; resist no.”, “Ask firmly; resist
no.”, “Ask firmly; insist; negotiate, keep trying.”, and “Don't take no for an
answer.”

For How strongly to say yes or no to something, the only valid recommendation
labels are: “Do it without being asked.”, “Don’t complain; do it cheerfully.”,
“Do it, even if you’re not cheerful about it.”, “Do it, but show that you’d
rather not.”, “Say you’d rather not, but do it gracefully.”, “Say no firmly,
but reconsider.”, “Say no confidently; resist saying yes.”, “Say no firmly;
resist saying yes.”, and “Don’t do it.”

Copy one valid label exactly for the counterfactual's recommendation. Never
invent a preparation step or advice sentence as a recommendation label.

Use warm, concrete, everyday examples. Do not make legal, medical,
mental-health, or safety claims. Do not give instructions for wrongdoing,
emergencies, or coercion. Keep each field concise and avoid repeating the
framework recommendation as dialogue someone should say aloud.
`

export const similarSituationsAgent = new Agent({
  id: "similar-situations",
  name: "Similar Situations",
  instructions: similarSituationsInstructions,
  model: "openai/gpt-6-luna",
})
