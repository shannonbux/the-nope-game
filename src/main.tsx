import "./instrument"

import React from "react"
import * as Sentry from "@sentry/react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { ThemeProvider } from "theme-ui"
import "normalize.css"

import { router } from "./router"
import theme from "./theme"

const rootElement = document.getElementById("root")

if (!rootElement) throw new Error("The app root is missing from index.html.")

createRoot(rootElement, {
  onCaughtError: Sentry.reactErrorHandler(),
  onRecoverableError: Sentry.reactErrorHandler(),
  onUncaughtError: Sentry.reactErrorHandler(),
}).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
)
