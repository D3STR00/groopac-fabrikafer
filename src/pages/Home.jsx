import { Link } from 'react-router-dom'
import ShutterIntro from '../components/ShutterIntro.jsx'
import Photo from '../components/Photo.jsx'
import { Page, Footer } from '../components/Layout.jsx'

function Panel({ to, children }) {
  return (
    <Link to={to} className="panel">
      {children}
    </Link>
  )
}

function GroopacPanel() {
  return (
    <Panel to="/groopac">
      <Photo tone="gold" label="Photo GROOPAC à ajouter" />
      <div className="panel-body">
        <img
          src="/logos/groopac.webp"
          width="280"
          height="280"
          alt="GROOPAC"
          className="panel-logo"
        />
        <p>
          Volets roulants métalliques : fabrication de lames, fourniture,
          installation et service après-vente.
        </p>
        <span className="btn btn-groopac">Découvrir GROOPAC</span>
      </div>
    </Panel>
  )
}

function FabrikaferPanel() {
  return (
    <Panel to="/fabrikafer">
      <Photo tone="navy" label="Photo FABRIKAFER à ajouter" />
      <div className="panel-body">
        <img
          src="/logos/fabrikafer.webp"
          width="325"
          height="264"
          alt="FABRIKAFER"
          className="panel-logo"
        />
        <p>
          Motorisation, automatisation de portails, vidéosurveillance,
          installation et maintenance.
        </p>
        <span className="btn btn-fabrikafer">Découvrir FABRIKAFER</span>
      </div>
    </Panel>
  )
}

export default function Home() {
  return (
    <Page>
      <ShutterIntro />
      <main className="container">
        <section className="home-hero">
          <h1>Deux marques. Un même savoir‑faire.</h1>
          <p>
            Choisissez votre univers pour découvrir nos produits et demander
            un devis.
          </p>
        </section>

        <section className="panels">
          <GroopacPanel />
          <FabrikaferPanel />
        </section>
      </main>
      <Footer />
    </Page>
  )
}
