import { useEffect } from 'react'
import brandLogo from './assets/Images/logo.png'
import queueWordmark from './assets/Images/Queue.png'
import './PaymentConfirmationPage.css'

function PaymentConfirmationPage() {
  useEffect(() => {
    document.title = 'Thank you | Queue-rious'
  }, [])

  function closeTab() {
    window.close()
    window.setTimeout(() => {
      if (!window.closed) {
        window.location.replace('/')
      }
    }, 100)
  }

  return (
    <main className="payment-confirmation-page">
      <section className="payment-confirmation-card" aria-labelledby="payment-confirmation-title">
        <a className="payment-confirmation-brand" href="/" aria-label="Queue-rious home">
          <span className="payment-confirmation-mark" aria-hidden="true">
            <img src={brandLogo} alt="" />
          </span>
          <span className="payment-confirmation-wordmark" aria-hidden="true">
            <img src={queueWordmark} alt="" />
          </span>
        </a>
        <span className="payment-confirmation-check" aria-hidden="true">✓</span>
        <p className="payment-confirmation-eyebrow">Queue-rious</p>
        <h1 id="payment-confirmation-title">Thank you for using our app!</h1>
        <p className="payment-confirmation-message">
          We appreciate you choosing Queue-rious for your journey. You can return to the app portal whenever you’re ready.
        </p>
        <button className="payment-confirmation-button" type="button" onClick={closeTab}>Close this tab</button>
        <p className="payment-confirmation-footer">Fixed routes. Easier rides.</p>
      </section>
    </main>
  )
}

export default PaymentConfirmationPage
