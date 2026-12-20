import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './follow.css'
import './components/sheet/sheet.css'
import App from './App.tsx'
import { SettingsProvider } from './lib/settings.tsx'
import { PrintProvider } from './components/sheet/PrintRoot.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <PrintProvider>
        <App />
      </PrintProvider>
    </SettingsProvider>
  </StrictMode>,
)
