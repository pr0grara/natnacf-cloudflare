import React, { useState } from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'
import donateGif from '../assets/donate_video.gif'
import impactImage from '../assets/natna_impact.jpg'

const ZELLE_EMAIL = 'natnachildrensfoundation@gmail.com'

// Live Stripe payment links, each a monthly subscription price (checked via API 2026-12-02).
const MONTHLY_TIERS = [
  { amount: 5, href: 'https://buy.stripe.com/4gMcN784r4262HKfOU3wQ06' },
  { amount: 25, href: 'https://buy.stripe.com/9B68wRdoLgOS5TW7io3wQ03' },
  { amount: 50, href: 'https://buy.stripe.com/9B6cN7fwT9mq824byE3wQ02' },
  { amount: 100, href: 'https://buy.stripe.com/9B65kFaczdCG1DGbyE3wQ04' },
]

function ZelleSection() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(ZELLE_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="dn-zelle">
      <p className="dn-zelle__label">Prefer to donate directly?</p>
      <button
        className="zelle-btn"
        onClick={() => setOpen(!open)}
        type="button"
      >
        <span className="zelle-logo">Zelle</span>
        Pay with Zelle
      </button>
      {open && (
        <div className="zelle-info">
          <p>Send your donation via Zelle to:</p>
          <div className="zelle-email">
            <span>{ZELLE_EMAIL}</span>
            <button onClick={copyEmail} className="copy-btn" type="button">
              {copied
                ? <><FiCheck size={14} /> Copied</>
                : <><FiCopy size={14} /> Copy</>}
            </button>
          </div>
          <p className="zelle-note">
            Open your bank app, select Zelle, and send to the email above.
          </p>
        </div>
      )}
    </div>
  )
}

export default function Donate() {
  return (
    <section className="dn-page">
      {/* Hero */}
      <div className="dn-hero">
        <h1 className="dn-hero__title">Support Our Mission</h1>
        <p className="dn-hero__sub">
          Your contribution directly empowers communities
          and transforms lives across Tigray.
        </p>
      </div>

      {/* Two clearly separate choices: one-time vs monthly */}
      <div className="dn-choices">
        <div className="dn-choice dn-choice--once">
          <span className="dn-choice__tag">One-time</span>
          <h2 className="dn-choice__title">Give once</h2>
          <p className="dn-choice__note">A single gift. You choose the amount.</p>
          <a
            href="https://donate.stripe.com/9B600lesP6ae2HK6ek3wQ07"
            target="_blank"
            rel="noopener noreferrer"
            className="dn-once__btn"
          >
            Donate any amount
          </a>
        </div>

        <div className="dn-choices__or" aria-hidden="true">or</div>

        <div className="dn-choice dn-choice--monthly">
          <span className="dn-choice__tag">Recurring</span>
          <h2 className="dn-choice__title">Give monthly</h2>
          <p className="dn-choice__note">Charged every month. Cancel anytime.</p>
          <ul className="dn-monthly">
            {MONTHLY_TIERS.map((tier) => (
              <li key={tier.amount} className="dn-monthly__card">
                <span className="dn-monthly__amt">${tier.amount}</span>
                <span className="dn-monthly__per">per month</span>
                <a
                  href={tier.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dn-monthly__btn"
                >
                  Give ${tier.amount}/mo
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="dn-manage">
        Already giving monthly?{' '}
        <a
          href="https://billing.stripe.com/p/login/fZu6oJ1G34264PSeKQ3wQ00"
          target="_blank"
          rel="noopener noreferrer"
        >
          Manage or cancel your monthly gift
        </a>
      </p>

      {/* Zelle — right below pricing */}
      <ZelleSection />

      {/* Your Impact */}
      <div className="dn-impact-section">
        <h2 className="dn-impact-section__title">Your Impact</h2>
        <div className="dn-impact-section__card">
          <span className="dn-impact-section__amt">$25</span>
          <p>Provides basic school supplies — including notebooks and pens — for three students for an entire year.</p>
        </div>
        <div className="dn-impact-section__card">
          <span className="dn-impact-section__amt">$50</span>
          <p>Ensures a child receives three meals a day for a full month.</p>
        </div>
        <div className="dn-impact-section__card">
          <span className="dn-impact-section__amt">$100</span>
          <p>Provides enough flour to sustain four households for an entire month.</p>
        </div>
      </div>

      {/* Instagram */}
      <div className="dn-ig">
        <a
          href="https://www.instagram.com/natnacf/"
          target="_blank"
          rel="noopener noreferrer"
          className="ig-follow-link"
        >
          Instagram — @natnacf
        </a>
      </div>

      {/* Media section */}
      <div className="dn-bottom">
        <div className="dn-bottom__media">
          <img src={donateGif} alt="NATNA community work" />
        </div>
        <div className="dn-bottom__media">
          <img
            src={impactImage}
            alt="Children supported by NATNA"
          />
        </div>
      </div>

      <p className="dn-tax">
        All donations are tax-deductible. NATNA is a registered
        501(c)(3) nonprofit organization.
      </p>
    </section>
  )
}
