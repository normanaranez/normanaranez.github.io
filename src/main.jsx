import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './hooks/useTheme'
import { SmoothScrollProvider } from './hooks/useSmoothScroll'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </ThemeProvider>
  </StrictMode>,
)
