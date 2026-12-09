# Mastra Studio prompt testing

Start Studio with `pnpm mastra:studio`, then open http://localhost:4111 and
select **Personalized Recommendation**. The initial prompt lives in
`src/mastra/agents/personalized-recommendation.ts`; edit it there while the
local server is running to keep refinements versioned in Git.

Run `pnpm mastra:seed-scenarios` once to add five versioned scenarios to the
Studio **Datasets** view. They cover a confident ask, a request best left
unasked, a firm no, a yes with honest limits, and intentionally incomplete
context. Open the dataset's **Experiments** tab to run the same cases whenever
you compare prompt or model changes.

You can also use this first test message in the Agent chat:

```text
Quiz context

What I want to ask: I need my roommate to keep shared spaces clear enough for
me to cook after work.

Quiz recommendation: Ask confidently; take no.

My answers and notes:
- I know what I want: Yes. I need the kitchen usable on weeknights.
- Can this person do it: Yes.
- Is my objective more important than the relationship: No. I want to keep
  things friendly.
- Is it a good time: Yes. We are both home this evening.

Please create my personalized recommendation.
```

As you refine the prompt, test a few contrasting situations:

- a tentative request with several "No" answers;
- a firm boundary where the relationship still matters;
- a short, factual request with no notes;
- incomplete context, which should result in one focused follow-up question.

For the first version, Studio edits are a local exploration aid. Keep changes
you like by placing them in the code-backed instruction string above; we can
add persistent Studio prompt versions and an evaluation dataset after the game
is connected.
