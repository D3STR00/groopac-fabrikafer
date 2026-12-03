// Contact details. Fill these in later.
// WhatsApp format: country code + number, digits only. Example: '212600000000'
// While a number is empty, the WhatsApp button stays disabled.
export const CONTACT = {
  groopac: {
    whatsapp: '',
  },
  fabrikafer: {
    whatsapp: '',
  },
}

export function whatsappLink(number, message) {
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
