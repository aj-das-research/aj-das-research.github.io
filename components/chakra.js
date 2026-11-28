import { ChakraProvider } from '@chakra-ui/react'
import theme from '../lib/theme'

// The site is light only; ignore any colour mode saved by the old theme.
const lightOnly = { type: 'localStorage', get: () => 'light', set: () => {} }

export default function Chakra({ children }) {
  return (
    <ChakraProvider theme={theme} colorModeManager={lightOnly}>
      {children}
    </ChakraProvider>
  )
}
