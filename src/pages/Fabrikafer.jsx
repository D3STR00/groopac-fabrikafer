import Photo from '../components/Photo.jsx'
import {
  BrandPage,
  Section,
  Chips,
  ActionBar,
  ActionLink,
} from '../components/Layout.jsx'
import { CONTACT, whatsappLink, telLink } from '../config.js'

const DOMAINS = [
  'Motorisation de volets roulants',
  'Automatisation de portails',
  'Accessoires d’automatisation',
  'Vidéosurveillance',
  'Installation',
  'Maintenance et après-vente',
]

const HELLO = 'Bonjour FABRIKAFER, je voudrais des informations.'

export default function Fabrikafer() {
  const whatsapp = whatsappLink(CONTACT.fabrikafer.whatsapp, HELLO)
  const phone = telLink(CONTACT.fabrikafer.phone)

  const bar = (
    <ActionBar>
      <ActionLink href={whatsapp} variant="whatsapp" event="whatsapp_click">
        WhatsApp
      </ActionLink>
      <ActionLink href={phone} variant="call" event="call_click">
        Appeler
      </ActionLink>
    </ActionBar>
  )

  return (
    <BrandPage bar={bar}>
      <section className="container brand-hero">
        <img
          src="/logos/fabrikafer.webp"
          width="325"
          height="264"
          alt="FABRIKAFER"
          className="hero-logo"
        />
        <h1>Motorisation, automatisation et vidéosurveillance.</h1>
        <p>
          Nous équipons, installons et entretenons vos volets roulants, vos
          portails et vos caméras.
        </p>
        <div className="hero-actions">
          <ActionLink href={whatsapp} variant="whatsapp" event="whatsapp_click">
            WhatsApp
          </ActionLink>
          <ActionLink href={phone} variant="call" event="call_click">
            Appeler
          </ActionLink>
        </div>
        <Photo tone="navy" ratio="wide" loading="eager" label="Photo FABRIKAFER à ajouter" />
      </section>

      <Section title="Nos domaines">
        <Chips items={DOMAINS} />
      </Section>

      <Section
        title="Catalogue et devis"
        lead="Le catalogue produits et le formulaire de devis arrivent bientôt. En attendant, contactez-nous directement."
      />
    </BrandPage>
  )
}
