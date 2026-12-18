import { useEffect, useState } from 'react'
import { useLanguage, localeFor } from './i18n.jsx'
import { Icon } from './icons.jsx'
import { useAuthSession, getCurrentUser, IS_DUMMY_LOGIN_ENABLED } from './auth.js'
import { Button } from '@design/components'

function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(localeFor(lang), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00`))
}

function formatCurrency(amount, currency, lang) {
  return new Intl.NumberFormat(localeFor(lang), { style: 'currency', currency }).format(amount)
}

function SupportTicketForm({ s }) {
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('normal')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return <div className="form-success"><p>{s.sentMessage}</p></div>
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="vx-field__label" htmlFor="ticketSubject">{s.ticketSubject}</label>
        <input className="vx-field__control"
          id="ticketSubject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={s.ticketSubjectPlaceholder}
          required
        />
      </div>
      <div className="form-row">
        <label className="vx-field__label" htmlFor="ticketDescription">{s.ticketDescription}</label>
        <textarea className="vx-field__control"
          id="ticketDescription"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={s.ticketDescriptionPlaceholder}
          required
        />
      </div>
      <div className="form-row">
        <label className="vx-field__label" htmlFor="ticketPriority">{s.ticketPriority}</label>
        <select className="vx-field__control" id="ticketPriority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">{s.priorityOptions.low}</option>
          <option value="normal">{s.priorityOptions.normal}</option>
          <option value="high">{s.priorityOptions.high}</option>
        </select>
      </div>
      <Button variant="primary" type="submit">{s.ticketSubmit}</Button>
    </form>
  )
}

export default function VisionHomePage() {
  const { t, lang } = useLanguage()
  const v = t.auth.visionHome
  const session = useAuthSession()
  const [showAllPayments, setShowAllPayments] = useState(false)
  const [showBillingDetail, setShowBillingDetail] = useState(false)
  const [supportOpen, setSupportOpen] = useState(false)

  useEffect(() => {
    if (!session) window.location.hash = '#/login'
  }, [session])

  if (!session) return null
  const user = getCurrentUser()
  if (!user) return null

  const account = user.account
  const payments = account ? [...account.payments].sort((a, b) => a.date.localeCompare(b.date)) : []
  const nextPayment = payments[0]

  return (
    <div>
      <section className="demo-hero">
        <div className="container">
          <h1>{v.greeting.replace('{name}', user.firstName)}</h1>
        </div>
      </section>

      <section className="demo-section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="#">{t.nav.home}</a>
            <span className="breadcrumb-sep" aria-hidden="true">/</span>
            <span aria-current="page">{v.eyebrow}</span>
          </nav>

          {IS_DUMMY_LOGIN_ENABLED && user.isDummy && (
            <div className="dummy-panel">
              <div className="dummy-panel-head">
                <Icon name="flask" size={18} />
                <strong>{t.auth.dummy.bannerTitle}</strong>
              </div>
              <p>{t.auth.dummy.bannerBody}</p>
            </div>
          )}

          {!account ? (
            <div className="vh-empty-state">
              <h2>{v.noAccount.title}</h2>
              <p>{v.noAccount.body}</p>
              <div className="vh-empty-actions">
                <a className="btn btn-dark" href="#contact">{v.noAccount.contactAgent}</a>
                <a className="btn btn-outline" href="#contact">{v.noAccount.scheduleSales}</a>
              </div>
            </div>
          ) : (
            <div className="vh-grid">
              <div className="vh-card">
                <div className="vh-card-icon"><Icon name="clipboard" /></div>
                <div className="vh-card-label">{v.subscriptions.title}</div>
                <div className="vh-card-value">{v.subscriptions.count.replace('{count}', account.subscriptions.length)}</div>
                <ul className="vh-sub-list">
                  {account.subscriptions.map((sub) => (
                    <li key={sub.name}>
                      <span>{sub.name}</span>
                      <span className="vh-pill">{v.status[sub.status]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="vh-card">
                <div className="vh-card-icon"><Icon name="clock" /></div>
                <div className="vh-card-label">{v.nextPayment.title}</div>
                <div className="vh-card-value">{v.nextPayment.label} {formatDate(nextPayment.date, lang)}</div>
                {payments.length > 1 && (
                  <Button variant="quiet" size="sm" onClick={() => setShowAllPayments((s) => !s)}>{v.nextPayment.viewAll}</Button>
                )}
                {showAllPayments && (
                  <ul className="vh-detail-list">
                    {payments.map((p) => (
                      <li key={p.date}>{formatDate(p.date, lang)} — {formatCurrency(p.amount, p.currency, lang)}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="vh-card">
                <div className="vh-card-icon"><Icon name="percent" /></div>
                <div className="vh-card-label">{v.amountDue.title}</div>
                <div className="vh-card-value">{formatCurrency(nextPayment.amount, nextPayment.currency, lang)}</div>
                <Button variant="quiet" size="sm" onClick={() => setShowBillingDetail((s) => !s)}>{v.amountDue.viewDetail}</Button>
                {showBillingDetail && (
                  <ul className="vh-detail-list">
                    {account.subscriptions.map((sub) => <li key={sub.name}>{sub.name}</li>)}
                  </ul>
                )}
              </div>
            </div>
          )}

          <div className="vh-grid vh-grid-actions">
            <div className="vh-card">
              <div className="vh-card-icon"><Icon name="gear" /></div>
              <h3>{v.support.title}</h3>
              <p>{v.support.body}</p>
              {!supportOpen ? (
                <Button onClick={() => setSupportOpen(true)}>{v.support.cta}</Button>
              ) : (
                <SupportTicketForm s={v.support} />
              )}
              <p className="field-hint">{v.support.responseTime}</p>
            </div>

            <div className="vh-card">
              <div className="vh-card-icon"><Icon name="clock" /></div>
              <h3>{v.appointment.title}</h3>
              <p>{v.appointment.body}</p>
              <a className="btn btn-outline" href="#contact">{v.appointment.cta}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
