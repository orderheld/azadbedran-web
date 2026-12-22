// Gemeinsame Bausteine für strukturierte Daten (schema.org, JSON-LD)
import type { Locale } from './i18n'
import { placeName } from './i18n'
import { site } from './site'
import type { Concert } from './seed'
import { concertExtras, concertHref } from './concert-pages'
import { crumbs } from './pages-text'

export const abs = (u: string) => (u.startsWith('http') ? u : `${site.url}${u}`)
export const artistRef = { '@id': `${site.url}/#artist` }
export const personRef = { '@id': `${site.url}/#person` }

export const isoDuration = (ms: number) => {
  const s = Math.round(ms / 1000)
  return `PT${Math.floor(s / 60)}M${s % 60}S`
}

export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Brotkrumen: Startseite → … → aktuelle Seite (Pfade ohne Sprachpräfix-Domain) */
export function breadcrumbLd(lang: Locale, items: { name: string; path: string }[]) {
  const all = [{ name: crumbs[lang].home, path: `/${lang}` }, ...items]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  }
}

// Zeitzone der Konzertorte (Winterzeit), damit Google die Uhrzeit richtig anzeigt
const tz: Record<string, string> = { TR: '+03:00', RU: '+03:00', FR: '+01:00', DE: '+01:00', CH: '+01:00', AT: '+01:00', NL: '+01:00', BE: '+01:00', SE: '+01:00', GB: '+00:00' }

export function eventLd(c: Concert, lang: Locale) {
  const x = concertExtras[c.id]
  const place = placeName(c, lang)
  return {
    '@type': 'MusicEvent',
    name: `Azad Bedran – ${place}`,
    description: `Azad Bedran live${c.venue ? ` – ${c.venue}` : ''}, ${place}`,
    url: `${site.url}${concertHref(lang, c)}`,
    startDate: c.time ? `${c.date}T${c.time}:00${tz[c.country] ?? ''}` : c.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    ...(c.poster ? { image: [abs(c.poster)] } : {}),
    location: {
      '@type': 'Place',
      name: c.venue ?? place,
      address: { '@type': 'PostalAddress', streetAddress: c.address ?? undefined, addressLocality: c.city || undefined, addressCountry: c.country },
    },
    performer: [{ '@type': 'Person', ...personRef, name: site.name }, ...(x?.lineup ?? []).map((name) => ({ '@type': 'Person', name }))],
    ...(c.ticketUrl || x?.price
      ? {
          offers: {
            '@type': 'Offer',
            url: c.ticketUrl ?? `${site.url}${concertHref(lang, c)}`,
            availability: c.soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
            ...(x?.price ? { price: x.price.value, priceCurrency: x.price.currency } : {}),
          },
        }
      : {}),
  }
}
