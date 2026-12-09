import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  define: {
    "process.env.REACT_SPINKIT_NO_STYLES": "false",
  },
  plugins: [react({ jsxImportSource: "theme-ui" })],
})
