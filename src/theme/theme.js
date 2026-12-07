import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#9a3412',
    },
    secondary: {
      main: '#1c2430',
    },
    background: {
      default: '#f3efe6',
    },
  },
  shape: {
    borderRadius: 12,
  },
})

export default theme
