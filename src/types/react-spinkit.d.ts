declare module "react-spinkit" {
  import type { ComponentType } from "react"

  interface SpinnerProps {
    color?: string
    fadeIn?: "full" | "half" | "quarter" | "none"
    name: string
  }

  const Spinner: ComponentType<SpinnerProps>
  export default Spinner
}
