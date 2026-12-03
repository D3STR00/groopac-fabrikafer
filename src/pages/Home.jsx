import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page">
      <main className="container">
        <section className="hero">
          <h1>Deux marques. Un même savoir-faire.</h1>
          <p>
            Choisissez votre univers pour découvrir nos produits et demander
            un devis.
          </p>
        </section>

        <section className="brands">
          <Link to="/groopac" className="card">
            <div className="logo-box">
              <img src="/logos/groopac.png" alt="GROOPAC" />
            </div>
            <h2 className="title-groopac">GROOPAC</h2>
            <p>
              Volets roulants métalliques : fabrication de lames, fourniture,
              installation et service après-vente.
            </p>
            <span className="btn btn-groopac">Découvrir GROOPAC</span>
          </Link>

          <Link to="/fabrikafer" className="card">
            <div className="logo-box">
              <img
                src="/logos/fabrikafer.png"
                alt="FABRIKAFER"
                className="logo-fab"
              />
            </div>
            <h2 className="title-fabrikafer">FABRIKAFER</h2>
            <p>
              Motorisation, automatisation de portails, vidéosurveillance,
              installation et maintenance.
            </p>
            <span className="btn btn-fabrikafer">Découvrir FABRIKAFER</span>
          </Link>
        </section>
      </main>

      <footer className="footer">
        <div className="container">GROOPAC · FABRIKAFER</div>
      </footer>
    </div>
  )
}
