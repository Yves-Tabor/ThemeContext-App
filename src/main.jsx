import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeContextProvider } from "./ThemeContextContext.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeContextProvider />
  </StrictMode>
)
