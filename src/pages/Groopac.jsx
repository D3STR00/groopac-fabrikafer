import { Link } from 'react-router-dom'

export default function Groopac() {
  return (
    <div className="page">
      <main className="container soon">
        <Link to="/" className="back">← Retour</Link>
        <div className="logo-box">
          <img src="/logos/groopac.png" alt="GROOPAC" />
        </div>
        <h1 className="title-groopac">GROOPAC</h1>
        <p>Page en construction.</p>
      </main>
    </div>
  )
}
