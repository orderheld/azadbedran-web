// Einzelseiten für Konzerte: nur, wenn Stadt, Ort und Plakat bekannt sind (sonst wäre die Seite dünn).
import type { Concert } from './seed'
import type { Locale } from './i18n'
import { href } from './routes'

// Zusatzangaben laut offiziellem Plakat bzw. Ticketshop (siehe Kommentare in lib/seed.ts)
export const concertExtras: Record<number, { price?: { value: number; currency: string; note?: Record<Locale, string> }; lineup?: string[]; ticketShop?: string }> = {
  // Plakat „Şeva Sersalê 2027“ (Instagram @azadbedran, von Ferhat 08.12.2026)
  17: {
    price: { value: 100, currency: 'EUR', note: { ku: 'zarok di bin 12 salî de 50 €', tr: '12 yaş altı çocuklar 50 €', en: 'children under 12: €50', ru: 'дети до 12 лет – 50 €' } },
    lineup: ['Hakim Lokman', 'Sherif Omeri', 'Azad Feqe', 'Sipan Xelat', 'Enwer Naif', 'Aamer Bajo', 'Sabah Haco'],
  },
  // Biletix (abgerufen 22.12.2026)
  18: { price: { value: 600, currency: 'TRY' }, ticketShop: 'Biletix' },
}

export const hasPage = (c: Concert) => !!(c.city && c.venue && c.poster)

const translit: Record<string, string> = { ç: 'c', ş: 's', ğ: 'g', ı: 'i', î: 'i', ê: 'e', û: 'u', ö: 'o', ü: 'u', â: 'a', ä: 'a', é: 'e' }
export const concertSlug = (c: Concert) =>
  `${c.date}-${c.city.toLowerCase().replace(/[çşğıîêûöüâäé]/g, (m) => translit[m] ?? m).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

export const concertHref = (lang: Locale, c: Concert) => (hasPage(c) ? `${href(lang, 'concerts')}/${concertSlug(c)}` : href(lang, 'concerts'))

export const mapsUrl = (c: Concert) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([c.venue?.split(' – ')[0], c.address, c.city.split(' / ').pop()].filter(Boolean).join(', '))}`

export const formatPrice = (lang: Locale, value: number, currency: string) =>
  new Intl.NumberFormat(lang === 'ku' ? 'tr' : lang, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value)
