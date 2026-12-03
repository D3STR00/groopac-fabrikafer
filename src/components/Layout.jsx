import Topbar from './Topbar.jsx'
import { track } from '../analytics.js'

export function Page({ children }) {
  return <div className="page">{children}</div>
}

// Brand pages: top bar, content, footer, and an optional action bar fixed to the
// bottom of the screen on phones. Pass the bar as `bar={<ActionBar>...</ActionBar>}`.
export function BrandPage({ bar, children }) {
  return (
    <div className={bar ? 'page page-with-bar' : 'page'}>
      <Topbar />
      <main>{children}</main>
      <Footer />
      {bar}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">GROOPAC et FABRIKAFER</div>
    </footer>
  )
}

export function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="container section">
      <h2 className="section-title">{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
      {children}
    </section>
  )
}

export function Chips({ items }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item} className="chip">{item}</li>
      ))}
    </ul>
  )
}

// Fixed to the bottom of the screen on phones, hidden on large screens.
export function ActionBar({ children }) {
  return (
    <div className="action-bar" role="region" aria-label="Contact rapide">
      {children}
    </div>
  )
}

// A button that is also a link. Without `href` it shows greyed out.
//   variant: 'groopac' | 'fabrikafer' | 'whatsapp' | 'call'
//   event:   optional analytics event name
export function ActionLink({ href, variant, event, children }) {
  const className = `btn btn-${variant}`

  if (!href) {
    return (
      <span className={`${className} btn-off`} aria-disabled="true">
        {children}
      </span>
    )
  }

  const external = href.startsWith('http')

  return (
    <a
      className={className}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={event ? () => track(event) : undefined}
    >
      {children}
    </a>
  )
}
