import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import EmailConfirmationPage from './EmailConfirmationPage.jsx'
import PaymentConfirmationPage from './PaymentConfirmationPage.jsx'

const isEmailConfirmationRoute = window.location.pathname.replace(/\/$/, '') === '/auth/confirm'
const isPaymentReturn = Boolean(new URLSearchParams(window.location.search).get('payment_intent_id'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isEmailConfirmationRoute
      ? <EmailConfirmationPage />
      : isPaymentReturn
        ? <PaymentConfirmationPage />
        : <App />}
  </StrictMode>,
)
