import './stripe-note.css'

// A one-page note to Stripe's hiring team. Unlisted: shared only by link (#/stripe).

const ME = [
  'I build and ship. Product Engineer at Juspay, a payments company, since Dec 2024 (intern first, full-time from Sep 2025).',
  'I built LATAM Airlines’ checkout as the only frontend engineer: 400 payments a day on 10% of their traffic.',
  'I built Juspay’s Open Finance Playground: launched on stage to 200+ people, used to pitch ~20 merchants.',
  'I’ve shipped Apple Pay, Google Pay, Pix, UPI and fingerprint approval for payments.',
  'I talk to merchants before I build. Once I showed a 6% drop-off they reported wasn’t real: they were counting orders, not sessions.',
]

const BUILT = [
  { text: 'PM Playground: a live tool I built for my own interview practice.', link: 'https://layahilarius.github.io/pm-playground/', label: 'Try it' },
  { text: 'Fraud rules in SQL: 0.6% → 99.8% of fraud money stopped.', link: 'https://layahilarius.github.io/revolut-po-case-study/#/fraud', label: 'Dashboard' },
  { text: '2,500 app reviews analysed, turned into a PRD and a prototype.', link: 'https://layahilarius.github.io/revolut-po-case-study/', label: 'Case study' },
]

const WHY = [
  'Businesses on Stripe moved $1.9 trillion in 2025, about 1.6% of global GDP. I want to work on payments at that scale.',
  'You shipped 350+ product updates last year. Shipping fast without dropping quality is how I like to work.',
  'Payment Methods is one of your home teams. Adding payment methods to a checkout is my day job.',
]

export default function StripeNote() {
  return (
    <div className="snote">
      <article className="snote-card">
        <p className="snote-eyebrow">A note to the Stripe team</p>
        <h1>Why Stripe, why me</h1>
        <p className="snote-open">Hi Stripe team,</p>
        <p className="snote-open">
          I work on the other side of the checkout. At Juspay I build the payment screens shoppers see, and I’ve learned how one confusing step can cost a merchant a sale. Stripe made taking money online feel simple, and that’s the kind of product I want to build. Your new grad programme asks what I’ve built, so here it is, short. I’m happy to move to San Francisco, Seattle or New York for it.
        </p>

        <h2>Why me</h2>
        <ul>{ME.map((t) => <li key={t}>{t}</li>)}</ul>

        <h2>Things I’ve built on my own</h2>
        <ul>
          {BUILT.map((d) => (
            <li key={d.label}>
              {d.text} <a href={d.link} target="_blank" rel="noreferrer">{d.label} →</a>
            </li>
          ))}
        </ul>

        <h2>Why Stripe</h2>
        <ul>{WHY.map((t) => <li key={t}>{t}</li>)}</ul>

        <p className="snote-ask"><b>One ask:</b> give me one conversation.</p>

        <p className="snote-sign">
          Laya H · <a href="https://layahilarius.github.io/">layahilarius.github.io</a> ·{' '}
          <a href="https://www.linkedin.com/in/laya17">linkedin.com/in/laya17</a>
        </p>
      </article>
    </div>
  )
}
