import Photo from '../components/Photo.jsx'
import { BrandPage, Section, Chips } from '../components/Layout.jsx'

const DOMAINS = [
  'Motorisation de volets roulants',
  'Automatisation de portails',
  'Accessoires d’automatisation',
  'Vidéosurveillance',
  'Installation',
  'Maintenance et après-vente',
]

export default function Fabrikafer() {
  return (
    <BrandPage>
      <section className="container brand-hero">
        <img src="/logos/fabrikafer.png" alt="FABRIKAFER" className="hero-logo" />
        <h1>Motorisation, automatisation et vidéosurveillance.</h1>
        <p>
          Nous équipons, installons et entretenons vos volets roulants, vos
          portails et vos caméras.
        </p>
        <Photo tone="navy" ratio="wide" label="Photo FABRIKAFER à ajouter" />
      </section>

      <Section title="Nos domaines">
        <Chips items={DOMAINS} />
      </Section>

      <Section
        title="Catalogue et devis"
        lead="Le catalogue produits et le formulaire de devis arrivent bientôt."
      />
    </BrandPage>
  )
}
