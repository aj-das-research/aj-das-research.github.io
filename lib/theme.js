import { extendTheme } from '@chakra-ui/react'

// Design tokens. The look follows Nils Lukas's site (nilslukas.github.io):
// warm off-white page, Inter for text, Source Serif 4 for headings. The
// accent is the blue of the MedOS logo (#0183ED to #2DC8F8); links use a
// slightly deeper shade so they stay readable. The site is light only.
export const tokens = {
  bg: '#FAFAF8',
  ink: '#131A1D',
  body: '#232A2E',
  muted: '#5A6468',
  accent: '#0A6FD0',
  accentBright: '#0183ED',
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

// Chakra's "teal" scale is remapped to the logo blue so existing buttons and badges match.
const colors = {
  teal: {
    50: '#EAF4FC',
    100: '#E3F2FD',
    200: '#B5DCF8',
    300: '#7CC3F5',
    400: '#0183ED',
    500: '#0A6FD0',
    600: '#0858A8',
    700: '#064785',
    800: '#05386A',
    900: '#03294E'
  }
}

const config = { initialColorMode: 'light', useSystemColorMode: false }

const theme = extendTheme({ config, styles, components, fonts, colors })
export default theme
