// 1. import `extendTheme` function
import { extendTheme } from '@chakra-ui/react'
import { color, generateLinearEasing } from 'framer-motion'

// 2. Add your color mode config
const config = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
}

// 3. extend the theme
const theme = extendTheme({
  config,
  colors: {
    gray:{
      500: '#A0AEC0',
      300: '#E2E8F0',
    },
     
  }
})

export default theme