/** @jsxImportSource theme-ui */
import React from "react"
import {
  Link,
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router"

import Game from "./pages/game"
import SimilarSituations from "./pages/similar-situations"

function Home() {
  return (
    <main
      sx={{
        color: `#333333`,
        fontSize: `16px`,
        lineHeight: `1.5`,
        margin: `0 auto`,
        maxWidth: `640px`,
        p: `32px 16px`,
      }}
    >
      <h1 sx={{ fontSize: `24px`, m: 0 }}>Welcome to the Nope Game</h1>
      <p>
        <Link to="/game" sx={{ color: `#392880` }}>
          Start new game
        </Link>
      </p>
      <p>
        Game inspired by <em>The Dime Game</em> from{" "}
        <a href="https://en.wikipedia.org/wiki/Dialectical_behavior_therapy">
          Dialectical behavior therapy (DBT)
        </a>
        .
      </p>
    </main>
  )
}

function NotFound() {
  return (
    <main sx={{ p: `32px 16px` }}>
      <h1>Not found</h1>
      <Link to="/game">Play the Nope Game</Link>
    </main>
  )
}

const rootRoute = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFound,
})
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: `/`,
  component: Home,
})
const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: `/game`,
  component: Game,
})
const similarSituationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: `/similar-situations`,
  component: SimilarSituations,
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    homeRoute,
    gameRoute,
    similarSituationsRoute,
  ]),
})
