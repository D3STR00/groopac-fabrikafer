// Sends an event to Google tag (gtag) if it is installed. Safe to call anywhere.
// Use these event names as conversions in Google Ads:
//   whatsapp_click, call_click, quote_submit
export function track(event, params = {}) {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, params)
    }
  } catch {
    // never let tracking break the page
  }
}
