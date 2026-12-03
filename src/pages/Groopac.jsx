import Photo from '../components/Photo.jsx'
import QuoteWizard from '../components/QuoteWizard.jsx'
import { SLAT_TYPES } from '../data.js'
import {
  BrandPage,
  Section,
  Chips,
  ActionBar,
  ActionLink,
} from '../components/Layout.jsx'
import { CONTACT, whatsappLink, telLink } from '../config.js'

const SPECS = [
  { term: 'Matière', detail: 'Acier galvanisé' },
  { term: 'Épaisseurs', detail: '6/10 à 9/10' },
  { term: 'Largeurs de lame', detail: '10,5 cm et 11,5 cm' },
  { term: 'Finition', detail: 'Peinture liquide, couleur au choix' },
]

const ALSO = [
  'Coulisses',
  'Fonds de lame',
  'Tabliers complets',
  'Moteurs',
  'Accessoires',
]

const HELLO = 'Bonjour GROOPAC, je voudrais des informations.'

export default function Groopac() {
  const whatsapp = whatsappLink(CONTACT.groopac.whatsapp, HELLO)
  const phone = telLink(CONTACT.groopac.phone)

  const bar = (
    <ActionBar>
      <ActionLink href="#devis" variant="groopac">Devis</ActionLink>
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
          src="/logos/groopac.webp"
          width="280"
          height="280"
          alt="GROOPAC"
          className="hero-logo"
        />
        <h1>Lames de volets roulants, fabriquées dans notre atelier.</h1>
        <p>
          Fabrication, fourniture, installation et service après-vente de
          volets roulants métalliques.
        </p>
        <div className="hero-actions">
          <ActionLink href="#devis" variant="groopac">Demander un devis</ActionLink>
          <ActionLink href={whatsapp} variant="whatsapp" event="whatsapp_click">
            WhatsApp
          </ActionLink>
        </div>
        <Photo tone="gold" ratio="wide" loading="eager" label="Photo GROOPAC à ajouter" />
      </section>

      <Section title="Quatre types de lames">
        <dl className="specs">
          {SPECS.map((s) => (
            <div key={s.term}>
              <dt>{s.term}</dt>
              <dd>{s.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="grid-4">
          {SLAT_TYPES.map((s) => (
            <article key={s.value} className="tile">
              <Photo tone="gold" label="Photo à ajouter" />
              <h3>{s.label}</h3>
              <p>{s.hint}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="Aussi disponible"
        lead="Nous fournissons et installons aussi des volets roulants complets."
      >
        <Chips items={ALSO} />
      </Section>

      <section id="devis" className="container section quote">
        <div className="quote-intro">
          <h2 className="section-title">Demande de devis</h2>
          <p className="section-lead">
            Trois étapes rapides. Notre équipe étudie votre demande et vous
            répond avec un devis.
          </p>
        </div>
        <QuoteWizard />
      </section>
    </BrandPage>
  )
}
