import { createTheme } from '@mui/material/styles'

const display = "'Unbounded', 'Manrope', system-ui, sans-serif"

const theme = createTheme({
  palette: {
    primary: { main: '#6d28d9', dark: '#5b21b6' },
    error: { main: '#dc2626' },
    background: { default: '#f7f5fc' },
    text: { primary: '#1b1530', secondary: '#6b6880' },
    divider: '#e6e1f2',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Manrope', system-ui, 'Segoe UI', sans-serif",
    h1: {
      fontFamily: display,
      fontWeight: 600,
      fontSize: 'clamp(1.6rem, 3.4vw, 2.4rem)',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h6: { fontFamily: display, fontWeight: 600, fontSize: '1.1rem' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minHeight: '100vh',
          background:
            'radial-gradient(900px 420px at 85% -80px, #e7dbff 0%, transparent 70%), #f7f5fc',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 1px 2px rgba(27,21,48,.06), 0 8px 24px rgba(27,21,48,.06)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: { head: { color: '#6b6880', fontWeight: 600 } },
    },
  },
})

export default theme
