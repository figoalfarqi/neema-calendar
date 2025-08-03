import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "react-datetime/css/react-datetime.css";
// import App from './App.tsx'
import CalendarPage from './pages/CalendarPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <CalendarPage /> 
  </StrictMode>,
)
