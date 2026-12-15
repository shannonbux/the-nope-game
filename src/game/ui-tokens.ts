export const colors = {
  blue: `#2C5985`,
  bluePale: `rgba(47, 103, 144, 0.1)`,
  gray: `#DCDCDC`,
  magenta: `#5C1873`,
  magentaPale: `#FAEBFF`,
  purple: `#392880`,
  purplePale: `#F1EDFF`,
  text: `#333333`,
  white: `#FFFFFF`,
} as const

export const spacing = {
  micro: `2px`,
  tight: `4px`,
  inline: `8px`,
  control: `12px`,
  content: `16px`,
  section: `24px`,
  page: `32px`,
  desktopPage: `48px`,
} as const

export const typography = {
  body: {
    fontSize: `16px`,
    lineHeight: `24px`,
  },
  control: {
    fontSize: `16px`,
    lineHeight: `21.28px`,
  },
  note: {
    fontFamily: `"Open Sans", sans-serif`,
    fontSize: `12px`,
    lineHeight: `16px`,
  },
  sectionHeading: {
    fontSize: `24px`,
    lineHeight: `32px`,
  },
} as const

export const desktopMedia = `@media (min-width: 768px)`
