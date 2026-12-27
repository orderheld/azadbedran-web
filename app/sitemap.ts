import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { href, pages } from '@/lib/routes'
import { site } from '@/lib/site'
import { getConcerts, getNews } from '@/lib/content'
import { vegerin } from '@/lib/album'
import { concertSlug, hasPage } from '@/lib/concert-pages'
import { gateEnabled } from '@/lib/gate'

// Bei jedem Abruf neu erzeugen: Die ISR-Variante (revalidate) wurde auf Vercel nicht
// erneuert (27.12.2026: 2 Tage alt, vergangenes Basel-Konzert noch drin)
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Solange der Passwortschutz aktiv ist, gibt es nur die Startseite je Sprache
  const gated = gateEnabled()
  const news = gated ? [] : await getNews(200)
  const { upcoming } = gated ? { upcoming: [] } : await getConcerts()
  const latestNews = news[0]?.date
  type P = { path: (l: (typeof locales)[number]) => string; modified?: string }
  const paths: P[] = gated ? [{ path: (l) => href(l) }] : [
    ...[undefined, ...pages].map((p): P => ({ path: (l) => href(l, p), modified: p === 'news' || p === undefined ? latestNews : undefined })),
    ...news.map((n): P => ({ path: (l) => `${href(l, 'news')}/${n.id}`, modified: n.date })),
    // Album- und Liedseiten (Vegerîn)
    { path: (l) => `${href(l, 'music')}/vegerin`, modified: vegerin.fullAlbum?.date ?? vegerin.releaseDate },
    ...vegerin.tracks.map((x): P => ({ path: (l) => `${href(l, 'music')}/vegerin/${x.slug}`, modified: vegerin.releaseDate })),
    // Einzelseiten der kommenden Konzerte (vergangene sind noindex)
    ...upcoming.filter(hasPage).map((c): P => ({ path: (l) => `${href(l, 'concerts')}/${concertSlug(c)}` })),
  ]
  return paths.flatMap(({ path, modified }) =>
    locales.map((l) => ({
      url: `${site.url}${path(l)}`,
      // Nur echte Änderungsdaten angeben (Google ignoriert sonst lastmod, wenn es bei jedem Abruf „jetzt“ ist)
      ...(modified ? { lastModified: new Date(modified) } : {}),
      changeFrequency: 'weekly' as const,
      priority: path(l) === href(l) ? 1 : 0.7,
      alternates: { languages: { ...Object.fromEntries(locales.map((x) => [x, `${site.url}${path(x)}`])), 'x-default': `${site.url}${path('ku')}` } },
    })),
  )
}
