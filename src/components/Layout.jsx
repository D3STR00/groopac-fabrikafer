import Topbar from './Topbar.jsx'

export function Page({ children }) {
  return <div className="page">{children}</div>
}

export function BrandPage({ children }) {
  return (
    <Page>
      <Topbar />
      <main>{children}</main>
      <Footer />
    </Page>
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
