import { useState } from 'react'
import Photo from '../components/Photo.jsx'
import { BrandPage, Section, Chips } from '../components/Layout.jsx'
import { CONTACT, whatsappLink } from '../config.js'

const SLAT_TYPES = [
  { id: 'plate', name: 'Lame plate', text: 'Lame droite, finition classique.' },
  { id: 'bombee', name: 'Lame bombée', text: 'Lame courbée, aspect arrondi.' },
  {
    id: 'plate-perforee',
    name: 'Lame plate perforée',
    text: 'Lame plate avec perforations pour la ventilation.',
  },
  {
    id: 'bombee-perforee',
    name: 'Lame bombée perforée',
    text: 'Lame courbée avec perforations.',
  },
]

const THICKNESSES = [
  { value: '6/10', label: '6/10 (0,6 mm)' },
  { value: '7/10', label: '7/10 (0,7 mm)' },
  { value: '8/10', label: '8/10 (0,8 mm)' },
  { value: '9/10', label: '9/10 (0,9 mm)' },
]

const WIDTHS = ['10,5 cm', '11,5 cm']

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

const EMPTY = {
  slat: SLAT_TYPES[0].name,
  thickness: THICKNESSES[0].value,
  width: WIDTHS[0],
  colour: '',
  height: '',
  length: '',
  quantity: '1',
  installation: 'Non',
  name: '',
  phone: '',
  city: '',
  notes: '',
}

function Field({ label, wide, children }) {
  return (
    <label className={wide === 'full' ? 'field field-full' : 'field'}>
      {label}
      {children}
    </label>
  )
}

function QuoteForm() {
  const [form, setForm] = useState(EMPTY)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const message = [
    'Bonjour GROOPAC, je souhaite recevoir un devis.',
    '',
    `Type de lame : ${form.slat}`,
    `Épaisseur : ${form.thickness}`,
    `Largeur de lame : ${form.width}`,
    `Couleur souhaitée : ${form.colour || '—'}`,
    `Dimensions : ${form.height || '—'} cm (hauteur) x ${form.length || '—'} cm (largeur)`,
    `Quantité : ${form.quantity}`,
    `Installation : ${form.installation}`,
    '',
    `Nom : ${form.name || '—'}`,
    `Téléphone : ${form.phone || '—'}`,
    `Ville : ${form.city || '—'}`,
    `Remarques : ${form.notes || '—'}`,
  ].join('\n')

  const link = whatsappLink(CONTACT.groopac.whatsapp, message)

  const submit = (e) => {
    e.preventDefault()
    if (link) window.open(link, '_blank', 'noopener')
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Type de lame">
          <select value={form.slat} onChange={set('slat')}>
            {SLAT_TYPES.map((s) => (
              <option key={s.id}>{s.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Épaisseur">
          <select value={form.thickness} onChange={set('thickness')}>
            {THICKNESSES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </Field>

        <Field label="Largeur de lame">
          <select value={form.width} onChange={set('width')}>
            {WIDTHS.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>
        </Field>

        <Field label="Couleur souhaitée">
          <input
            value={form.colour}
            onChange={set('colour')}
            placeholder="Ex. blanc, gris anthracite"
          />
        </Field>

        <Field label="Hauteur (cm)">
          <input type="number" min="0" value={form.height} onChange={set('height')} />
        </Field>

        <Field label="Largeur (cm)">
          <input type="number" min="0" value={form.length} onChange={set('length')} />
        </Field>

        <Field label="Quantité">
          <input type="number" min="1" value={form.quantity} onChange={set('quantity')} />
        </Field>

        <Field label="Installation nécessaire ?">
          <select value={form.installation} onChange={set('installation')}>
            <option>Non</option>
            <option>Oui</option>
          </select>
        </Field>

        <Field label="Nom *">
          <input value={form.name} onChange={set('name')} required />
        </Field>

        <Field label="Téléphone *">
          <input type="tel" value={form.phone} onChange={set('phone')} required />
        </Field>

        <Field label="Ville">
          <input value={form.city} onChange={set('city')} />
        </Field>

        <Field label="Remarques" wide="full">
          <textarea rows="3" value={form.notes} onChange={set('notes')} />
        </Field>
      </div>

      <p className="hint">
        Vous pourrez joindre une photo de votre fenêtre dans la conversation
        WhatsApp.
      </p>

      <button type="submit" className="btn btn-groopac btn-wide" disabled={!link}>
        {link ? 'Envoyer la demande sur WhatsApp' : 'WhatsApp bientôt disponible'}
      </button>
    </form>
  )
}

export default function Groopac() {
  return (
    <BrandPage>
      <section className="container brand-hero">
        <img src="/logos/groopac.png" alt="GROOPAC" className="hero-logo" />
        <h1>Lames de volets roulants, fabriquées dans notre atelier.</h1>
        <p>
          Fabrication, fourniture, installation et service après-vente de
          volets roulants métalliques.
        </p>
        <a href="#devis" className="btn btn-groopac">Demander un devis</a>
        <Photo tone="gold" ratio="wide" label="Photo GROOPAC à ajouter" />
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
            <article key={s.id} className="tile">
              <Photo tone="gold" label="Photo à ajouter" />
              <h3>{s.name}</h3>
              <p>{s.text}</p>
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
            Décrivez votre besoin. Notre équipe étudie votre demande et vous
            répond avec un devis. Aucun prix n’est affiché sur le site.
          </p>
        </div>
        <QuoteForm />
      </section>
    </BrandPage>
  )
}
