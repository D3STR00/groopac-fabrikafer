// Contact details. Fill these in later.
// Format: country code + number, digits only. Example for Morocco: '212612345678'
// Empty numbers keep the matching buttons greyed out.
export const CONTACT = {
  groopac: {
    whatsapp: '',
    phone: '',
  },
  fabrikafer: {
    whatsapp: '',
    phone: '',
  },
}

export function whatsappLink(number, message = '') {
  if (!number) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${text}`
}

export function telLink(number) {
  if (!number) return null
  return `tel:+${number}`
}
