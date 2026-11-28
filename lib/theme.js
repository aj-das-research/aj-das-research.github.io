import { extendTheme } from '@chakra-ui/react'

// Design tokens. The look follows Nils Lukas's site (nilslukas.github.io):
// warm off-white page, Inter for text, Source Serif 4 for headings, one
// teal accent. The site is light only.
export const tokens = {
  bg: '#FAFAF8',
  ink: '#131A1D',
  body: '#232A2E',
  muted: '#5A6468',
  accent: '#1D5C6E',
  accentBright: '#3B8595',
  border: '#E2E7E8'
}

const serif =
  "'Source Serif 4', 'Iowan Old Style', Georgia, 'Times New Roman', serif"
const sans =
  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"

const styles = {
  global: {
    html: { bg: tokens.bg },
    body: {
      bg: 'transparent',
      color: tokens.body,
      fontSize: '15.5px',
      lineHeight: 1.65
    }
  }
}

const components = {
  Heading: {
    baseStyle: { fontWeight: 500, color: tokens.ink, letterSpacing: '-.005em' },
    variants: {
      'section-title': {
        fontSize: '1.2rem',
        paddingBottom: '.5rem',
        marginTop: 3,
        marginBottom: 4,
        borderBottom: `1px solid ${tokens.border}`
      }
    }
  },
  Link: {
    baseStyle: {
      color: tokens.accent,
      textUnderlineOffset: 2,
      _hover: { color: tokens.accentBright }
    }
  }
}

const fonts = { heading: serif, body: sans }

// Chakra's "teal" is remapped to the accent so existing buttons and badges match.
const colors = {
  teal: {
    50: '#EAF0F2',
    100: '#E1EDF0',
    200: '#BFD5DB',
    300: '#8FB6C0',
    400: '#3B8595',
    500: '#1D5C6E',
    600: '#144553',
    700: '#103A46',
    800: '#0C2C35',
    900: '#081E24'
  }
}

const config = { initialColorMode: 'light', useSystemColorMode: false }

const theme = extendTheme({ config, styles, components, fonts, colors })
export default theme
