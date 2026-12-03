import { Link } from 'react-router-dom'

export default function Fabrikafer() {
  return (
    <div className="page">
      <main className="container soon">
        <Link to="/" className="back">← Retour</Link>
        <div className="logo-box">
          <img
            src="/logos/fabrikafer.png"
            alt="FABRIKAFER"
            className="logo-fab"
          />
        </div>
        <h1 className="title-fabrikafer">FABRIKAFER</h1>
        <p>Page en construction.</p>
      </main>
    </div>
  )
}
