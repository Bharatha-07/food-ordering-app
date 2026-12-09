import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HashRouter } from 'react-router-dom'
import { FoodProvider } from './context/FoodContext.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <FoodProvider>
        <App />
      </FoodProvider>
    </HashRouter>
  </StrictMode>,
)
