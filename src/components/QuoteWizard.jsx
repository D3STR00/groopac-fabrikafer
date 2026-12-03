import { useRef, useState } from 'react'
import { CONTACT, whatsappLink } from '../config.js'
import { ActionLink } from './Layout.jsx'
import { track } from '../analytics.js'
import { SLAT_TYPES } from '../data.js'

const THICKNESSES = [
  { value: '6/10', label: '6/10', hint: '0,6 mm' },
  { value: '7/10', label: '7/10', hint: '0,7 mm' },
  { value: '8/10', label: '8/10', hint: '0,8 mm' },
  { value: '9/10', label: '9/10', hint: '0,9 mm' },
]

const WIDTHS = [
  { value: '10,5 cm', label: '10,5 cm' },
  { value: '11,5 cm', label: '11,5 cm' },
]

const YES_NO = [
  { value: 'Non', label: 'Non' },
  { value: 'Oui', label: 'Oui' },
]

const STEPS = ['Votre lame', 'Dimensions', 'Vos coordonnées']

const EMPTY = {
  slat: SLAT_TYPES[0].value,
  thickness: THICKNESSES[0].value,
  width: WIDTHS[0].value,
  colour: '',
  height: '',
  length: '',
  quantity: 1,
  installation: 'Non',
  name: '',
  phone: '',
  city: '',
  notes: '',
}

// Big, tappable single-choice buttons.
//   layout: 'cards' (one per row, with a hint) | 'chips' (two per row)
function ChoiceGroup({ legend, name, value, onChange, options, layout = 'chips' }) {
  return (
    <fieldset className="choice-group">
      <legend>{legend}</legend>
      <div className={`choices choices-${layout}`}>
        {options.map((o) => (
          <label key={o.value} className="choice">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span className="choice-face">
              <strong>{o.label}</strong>
              {o.hint ? <small>{o.hint}</small> : null}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint ? <small>{hint}</small> : null}
    </label>
  )
}

function Progress({ step }) {
  return (
    <div className="progress">
      <p className="progress-label">
        Étape {step + 1} sur {STEPS.length} : {STEPS[step]}
      </p>
      <ol className="progress-bar" aria-hidden="true">
        {STEPS.map((s, i) => (
          <li key={s} className={i <= step ? 'progress-seg progress-seg-on' : 'progress-seg'} />
        ))}
      </ol>
    </div>
  )
}

function buildMessage(f) {
  return [
    'Bonjour GROOPAC, je souhaite recevoir un devis.',
    '',
    `Type de lame : ${f.slat}`,
    `Épaisseur : ${f.thickness}`,
    `Largeur de lame : ${f.width}`,
    `Couleur souhaitée : ${f.colour || 'à discuter'}`,
    `Dimensions : ${f.height || '?'} cm (hauteur) x ${f.length || '?'} cm (largeur)`,
    `Quantité : ${f.quantity}`,
    `Installation : ${f.installation}`,
    '',
    `Nom : ${f.name}`,
    `Téléphone : ${f.phone}`,
    `Ville : ${f.city || '—'}`,
    `Remarques : ${f.notes || '—'}`,
  ].join('\n')
}

export default function QuoteWizard() {
  const [form, setForm] = useState(EMPTY)
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(false)
  const top = useRef(null)

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))
  const onInput = (key) => (e) => set(key)(e.target.value)

  const goTo = (n) => {
    setStep(n)
    // keep the form in view on a small screen
    requestAnimationFrame(() =>
      top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  const link = whatsappLink(CONTACT.groopac.whatsapp, buildMessage(form))

  const submit = (e) => {
    e.preventDefault()
    if (step < STEPS.length - 1) {
      track('quote_step', { step: step + 2 })
      goTo(step + 1)
      return
    }
    track('quote_submit')
    setSent(true)
    if (link) window.open(link, '_blank', 'noopener')
    requestAnimationFrame(() =>
      top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  if (sent) {
    return (
      <div className="form" ref={top}>
        <h3 className="form-title">Votre demande est prête</h3>
        <p className="form-text">
          {link
            ? 'WhatsApp doit s’ouvrir avec votre message. Appuyez sur Envoyer dans WhatsApp pour finir. Si rien ne s’ouvre, utilisez le bouton ci-dessous.'
            : 'Le contact WhatsApp n’est pas encore configuré sur ce site de test.'}
        </p>
        <div className="form-actions form-actions-stack">
          <ActionLink href={link} variant="whatsapp" event="whatsapp_click">
            Ouvrir WhatsApp
          </ActionLink>
          <button type="button" className="btn btn-ghost" onClick={() => { setSent(false); goTo(0) }}>
            Modifier ma demande
          </button>
        </div>
      </div>
    )
  }

  const last = step === STEPS.length - 1

  return (
    <form className="form" onSubmit={submit} ref={top}>
      <Progress step={step} />

      {step === 0 && (
        <div className="form-stack">
          <ChoiceGroup
            legend="Type de lame"
            name="slat"
            layout="cards"
            value={form.slat}
            onChange={set('slat')}
            options={SLAT_TYPES}
          />
          <ChoiceGroup
            legend="Épaisseur"
            name="thickness"
            value={form.thickness}
            onChange={set('thickness')}
            options={THICKNESSES}
          />
          <ChoiceGroup
            legend="Largeur de lame"
            name="width"
            value={form.width}
            onChange={set('width')}
            options={WIDTHS}
          />
          <Field label="Couleur souhaitée" hint="Peinture réalisée dans notre atelier selon votre choix.">
            <input
              value={form.colour}
              onChange={onInput('colour')}
              placeholder="Ex. blanc, gris anthracite"
              autoComplete="off"
              enterKeyHint="next"
            />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="form-stack">
          <div className="two-up">
            <Field label="Hauteur (cm)">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={form.height}
                onChange={onInput('height')}
                autoComplete="off"
                enterKeyHint="next"
              />
            </Field>
            <Field label="Largeur (cm)">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={form.length}
                onChange={onInput('length')}
                autoComplete="off"
                enterKeyHint="next"
              />
            </Field>
          </div>
          <p className="form-text">
            Vous ne connaissez pas les dimensions ? Laissez vide, nous vous
            aiderons.
          </p>

          <div className="field">
            <span>Quantité</span>
            <div className="qty">
              <button
                type="button"
                className="qty-btn"
                aria-label="Diminuer la quantité"
                onClick={() => set('quantity')(Math.max(1, form.quantity - 1))}
              >
                −
              </button>
              <output className="qty-value" aria-live="polite">{form.quantity}</output>
              <button
                type="button"
                className="qty-btn"
                aria-label="Augmenter la quantité"
                onClick={() => set('quantity')(Math.min(99, form.quantity + 1))}
              >
                +
              </button>
            </div>
          </div>

          <ChoiceGroup
            legend="Installation nécessaire ?"
            name="installation"
            value={form.installation}
            onChange={set('installation')}
            options={YES_NO}
          />
        </div>
      )}

      {step === 2 && (
        <div className="form-stack">
          <p className="recap">
            {form.slat}, {form.thickness}, {form.width}. {form.quantity}{' '}
            {form.quantity > 1 ? 'pièces' : 'pièce'}.
          </p>
          <Field label="Nom">
            <input
              value={form.name}
              onChange={onInput('name')}
              required
              autoComplete="name"
              enterKeyHint="next"
            />
          </Field>
          <Field label="Téléphone">
            <input
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={onInput('phone')}
              required
              minLength={8}
              autoComplete="tel"
              enterKeyHint="next"
            />
          </Field>
          <Field label="Ville">
            <input
              value={form.city}
              onChange={onInput('city')}
              autoComplete="address-level2"
              enterKeyHint="next"
            />
          </Field>
          <Field label="Remarques (facultatif)">
            <textarea rows="3" value={form.notes} onChange={onInput('notes')} />
          </Field>
          <p className="form-text">
            Vous pourrez joindre une photo de votre fenêtre dans la
            conversation WhatsApp. Aucun prix n’est affiché sur le site : nous
            vous répondons avec un devis.
          </p>
        </div>
      )}

      <div className="form-actions">
        {step > 0 && (
          <button type="button" className="btn btn-ghost" onClick={() => goTo(step - 1)}>
            Retour
          </button>
        )}
        <button type="submit" className="btn btn-groopac btn-grow">
          {last ? 'Envoyer sur WhatsApp' : 'Continuer'}
        </button>
      </div>
    </form>
  )
}
