import { existsSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"

import { Mastra } from "@mastra/core"
import { LibSQLStore } from "@mastra/libsql"

import { personalizedRecommendationAgent } from "./agents/personalized-recommendation"
import { similarSituationsAgent } from "./agents/similar-situations"

function findProjectRoot(startingDirectory: string) {
  let directory = startingDirectory

  while (!existsSync(join(directory, "package.json"))) {
    const parentDirectory = dirname(directory)
    if (parentDirectory === directory)
      throw new Error("Could not find the Nope Game project root.")
    directory = parentDirectory
  }

  return directory
}

const projectRoot = findProjectRoot(process.cwd())
const databasePath = join(projectRoot, ".mastra", "nope-game.db")

mkdirSync(dirname(databasePath), { recursive: true })

export const mastra = new Mastra({
  agents: { personalizedRecommendationAgent, similarSituationsAgent },
  storage: new LibSQLStore({
    id: "nope-game-studio",
    url: `file:${databasePath}`,
  }),
})
