import "@fontsource/karla/400.css"
import "@fontsource/karla/latin-300-italic.css"
import "@fontsource/karla/700.css"
import "@fontsource/open-sans/latin-400.css"
import "@fontsource/open-sans/latin-700.css"
import { tailwind } from "@theme-ui/presets"

const theme = {
  ...tailwind,
  fonts: {
    ...tailwind.fonts,
    body: `"Karla", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
  },
  styles: {
    ...tailwind.styles,
    h5: { ...tailwind.styles.h5, fontWeight: 700 },
  },
}

export default theme
