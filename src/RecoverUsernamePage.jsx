import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './i18n.jsx'
import { Icon } from './icons.jsx'
import { recoverUsername } from './auth.js'
import { Button } from '@design/components'

export default function RecoverUsernamePage() {
  const { t } = useLanguage()
  const a = t.auth.recoverUsername
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const resultRef = useRef(null)

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [result])

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    const res = recoverUsername(email)
    setSubmitting(false)
    setResult(res)
  }

  return (
    <div>
      <section className="demo-hero">
        <div className="container">
          <span className="eyebrow">{a.eyebrow}</span>
          <h1>{a.title}</h1>
        </div>
      </section>
      <section className="demo-section">
        <div className="container auth-shell">
          {result ? (
            <div ref={resultRef}>
              <div className="form-success"><p>{a.genericMessage}</p></div>
              {result.username && (
                <div className="dummy-panel">
                  <div className="dummy-panel-head">
                    <Icon name="flask" size={18} />
                    <strong>{a.devPanelLabel}</strong>
                  </div>
                  <p className="dev-panel-value">{result.username}</p>
                </div>
              )}
              <p className="auth-switch"><a href="#/login">{a.backToLogin}</a></p>
            </div>
          ) : (
            <form className="lead-form auth-card" onSubmit={handleSubmit}>
              <p className="section-sub flush">{a.sub}</p>
              <div className="form-row">
                <label className="vx-field__label" htmlFor="email">{a.email}</label>
                <input className="vx-field__control"
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={a.emailPlaceholder}
                  required
                />
              </div>
              <Button variant="primary" type="submit" loading={submitting}>{submitting ? a.submitting : a.submit}</Button>
              <p className="auth-switch"><a href="#/login">{a.backToLogin}</a></p>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
