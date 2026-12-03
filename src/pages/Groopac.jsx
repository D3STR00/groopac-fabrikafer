import { useState } from 'react'
import { Link } from 'react-router-dom'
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

const SOURCED = [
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

export default function Groopac() {
  const [form, setForm] = useState(EMPTY)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const message = [
    'Bonjour GROOPAC, je souhaite une demande de devis.',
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
  const ready = form.name.trim() && form.phone.trim()

  const submit = (e) => {
    e.preventDefault()
    if (link && ready) window.open(link, '_blank', 'noopener')
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="back">← Retour</Link>
          <img src="/logos/groopac.png" alt="GROOPAC" className="topbar-logo" />
        </div>
      </header>

      <main>
        <section className="container brand-hero">
          <h1 className="title-groopac">Confort &amp; Robustesse</h1>
          <p>
            Lames de volets roulants en acier galvanisé, fabriquées dans notre
            atelier. Fourniture, installation et service après-vente.
          </p>
          <a href="#devis" className="btn btn-groopac">Demander un devis</a>
        </section>

        <section className="container section">
          <h2 className="section-title">Nos lames fabriquées en atelier</h2>
          <p className="section-lead">
            Acier galvanisé, épaisseurs de 6/10 à 9/10, largeurs 10,5 et
            11,5 cm. Peinture liquide au pistolet, dans la couleur de votre
            choix.
          </p>
          <div className="grid-4">
            {SLAT_TYPES.map((s) => (
              <div key={s.id} className="tile">
                <div className="tile-photo">Photo à venir</div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container section">
          <h2 className="section-title">Aussi disponible</h2>
          <p className="section-lead">
            Nous fournissons et installons des volets roulants complets.
          </p>
          <div className="chips">
            {SOURCED.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </section>

        <section id="devis" className="container section">
          <h2 className="section-title">Demande de devis</h2>
          <p className="section-lead">
            Remplissez le formulaire. Notre équipe étudie votre demande et
            vous répond avec un devis. Aucun prix n’est affiché ici.
          </p>

          <form className="form" onSubmit={submit}>
            <div className="form-grid">
              <label>
                Type de lame
                <select value={form.slat} onChange={set('slat')}>
                  {SLAT_TYPES.map((s) => (
                    <option key={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Épaisseur
                <select value={form.thickness} onChange={set('thickness')}>
                  {THICKNESSES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </label>

              <label>
                Largeur de lame
                <select value={form.width} onChange={set('width')}>
                  {WIDTHS.map((w) => (
                    <option key={w}>{w}</option>
                  ))}
                </select>
              </label>

              <label>
                Couleur souhaitée
                <input
                  value={form.colour}
                  onChange={set('colour')}
                  placeholder="Ex. blanc, gris anthracite"
                />
              </label>

              <label>
                Hauteur (cm)
                <input
                  type="number"
                  min="0"
                  value={form.height}
                  onChange={set('height')}
                />
              </label>

              <label>
                Largeur (cm)
                <input
                  type="number"
                  min="0"
                  value={form.length}
                  onChange={set('length')}
                />
              </label>

              <label>
                Quantité
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={set('quantity')}
                />
              </label>

              <label>
                Installation nécessaire ?
                <select value={form.installation} onChange={set('installation')}>
                  <option>Non</option>
                  <option>Oui</option>
                </select>
              </label>

              <label>
                Nom *
                <input value={form.name} onChange={set('name')} required />
              </label>

              <label>
                Téléphone *
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  required
                />
              </label>

              <label>
                Ville
                <input value={form.city} onChange={set('city')} />
              </label>

              <label className="full">
                Remarques
                <textarea
                  rows="3"
                  value={form.notes}
                  onChange={set('notes')}
                />
              </label>
            </div>

            <p className="hint">
              Vous pourrez joindre une photo de votre fenêtre directement dans
              la conversation WhatsApp.
            </p>

            <button
              type="submit"
              className="btn btn-groopac btn-wide"
              disabled={!link}
            >
              {link
                ? 'Envoyer la demande sur WhatsApp'
                : 'WhatsApp bientôt disponible'}
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="container">GROOPAC · Confort &amp; Robustesse</div>
      </footer>
    </div>
  )
}
