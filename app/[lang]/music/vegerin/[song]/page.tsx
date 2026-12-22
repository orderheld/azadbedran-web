import Link from 'next/link'
import { notFound } from 'next/navigation'
import BrandIcon from '@/components/BrandIcon'
import YouTubeLite from '@/components/YouTubeLite'
import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import { formatDate, isLocale, locales } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { href } from '@/lib/routes'
import { site } from '@/lib/site'
import { albumHref, albumText, songBySlug, songHref, songLinks, vegerin, youtubeUrl } from '@/lib/album'
import { albumPage, fmtLength, songPage, songQuotes } from '@/lib/pages-text'
import { abs, artistRef, breadcrumbLd, isoDuration, ldJson } from '@/lib/structured'
import { loadDict } from '@/lib/content'

export const dynamicParams = false
export const generateStaticParams = () => locales.flatMap((lang) => vegerin.tracks.map((x) => ({ lang, song: x.slug })))

export async function generateMetadata({ params }: PageProps<'/[lang]/music/vegerin/[song]'>) {
  const { lang, song } = await params
  const x = songBySlug(song)
  if (!isLocale(lang) || !x) return {}
  const p = songPage[lang]
  return pageMeta(lang, `/music/vegerin/${x.slug}`, p.title(x), p.description(x), { url: `/images/vegerin/${x.youtube}.jpg`, width: 1280, height: 720, alt: `Azad Bedran – ${x.title}` })
}

export default async function SongPage({ params }: PageProps<'/[lang]/music/vegerin/[song]'>) {
  const { lang, song } = await params
  const x = songBySlug(song)
  if (!isLocale(lang) || !x) notFound()
  const t = await loadDict(lang)
  const p = songPage[lang]
  const a = albumText[lang]
  const f = p.facts
  const tracks = [...vegerin.tracks].sort((m, n) => m.n - n.n)
  const quote = songQuotes[x.slug]?.[lang]
  const role = (r: 'lyrics' | 'music' | 'both' | 'arr') => x.credits.filter((c) => c.role === r).map((c) => c.name).join(', ')
  const poster = `/images/vegerin/${x.youtube}.jpg`

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MusicRecording',
        name: x.title,
        url: `${site.url}${songHref(lang, x)}`,
        image: abs(poster),
        duration: isoDuration(x.ms),
        isrcCode: x.isrc,
        datePublished: x.date,
        byArtist: { '@type': 'MusicGroup', ...artistRef, name: site.name },
        inAlbum: { '@type': 'MusicAlbum', '@id': `${site.url}/music/vegerin#album`, name: vegerin.title, url: `${site.url}${albumHref(lang)}` },
        recordingOf: {
          '@type': 'MusicComposition',
          name: x.title,
          ...(x.credits.some((c) => c.role === 'lyrics' || c.role === 'both') ? { lyricist: x.credits.filter((c) => c.role === 'lyrics' || c.role === 'both').map((c) => ({ '@type': 'Person', name: c.name })) } : {}),
          composer: x.credits.filter((c) => c.role === 'music' || c.role === 'both').map((c) => ({ '@type': 'Person', name: c.name })),
        },
        sameAs: songLinks(x).map((l) => l.url),
      },
      {
        '@type': 'VideoObject',
        name: `Azad Bedran – ${x.title}`,
        description: p.intro(x),
        thumbnailUrl: abs(poster),
        uploadDate: x.date,
        contentUrl: youtubeUrl(x.youtube),
        embedUrl: `https://www.youtube-nocookie.com/embed/${x.youtube}`,
      },
      breadcrumbLd(lang, [
        { name: t.nav.music, path: href(lang, 'music') },
        { name: vegerin.title, path: albumHref(lang) },
        { name: x.title, path: songHref(lang, x) },
      ]),
    ],
  }

  return (
    <main className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href={href(lang, 'music')}>{t.nav.music}</Link><span aria-hidden>/</span><Link href={albumHref(lang)}>{vegerin.title}</Link><span aria-hidden>/</span><span aria-current="page">{x.title}</span>
        </nav>
        <div className="detail-grid">
          <div className="detail-media">
            <YouTubeLite id={x.youtube} title={`Azad Bedran – ${x.title}`} playLabel={a.play} poster={poster} eager />
          </div>
          <div className="detail-body">
            <p className="eyebrow">{p.kicker(x.n)}</p>
            <h1 className="display xl">{x.title}</h1>
            <p className="detail-by">Azad Bedran</p>
            <p className="eyebrow detail-listen">{p.listen}</p>
            <ul className="detail-platforms">
              {songLinks(x).map((l) => (
                <li key={l.id}><a href={l.url} target="_blank" rel="noopener"><BrandIcon id={l.id} size={18} />{l.label}<ArrowUpRight size={13} /></a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-text">
          <p>{p.intro(x)}</p>
          {quote && (
            <figure className="detail-quote">
              <blockquote>“{quote}”</blockquote>
              <figcaption>{p.quoteBy}</figcaption>
            </figure>
          )}
        </div>

        <dl className="detail-facts is-wide">
          <div><dt>{f.album}</dt><dd><Link href={albumHref(lang)}>{vegerin.title}</Link> ({vegerin.year})</dd></div>
          <div><dt>{f.track}</dt><dd>{x.n} / {tracks.length}</dd></div>
          {role('both') && <div><dt>{f.both}</dt><dd>{role('both')}</dd></div>}
          {role('lyrics') && <div><dt>{f.lyrics}</dt><dd>{role('lyrics')}</dd></div>}
          {role('music') && <div><dt>{f.music}</dt><dd>{role('music')}</dd></div>}
          {role('arr') && <div><dt>{f.arr}</dt><dd>{role('arr')}</dd></div>}
          {x.director && <div><dt>{f.director}</dt><dd>{x.director}</dd></div>}
          <div><dt>{f.video}</dt><dd>{formatDate(x.date, lang)}</dd></div>
          <div><dt>{f.platforms}</dt><dd>{formatDate(vegerin.releaseDate, lang)}</dd></div>
          <div><dt>{f.length}</dt><dd>{fmtLength(x.ms)}</dd></div>
          <div><dt>ISRC</dt><dd>{x.isrc}</dd></div>
        </dl>
        <p className="muted small detail-note">{p.noLyrics}</p>

        <h2 className="sub-head">{albumPage[lang].more}</h2>
        <ol className="vegerin-tracks detail-tracks">
          {tracks.map((o) => (
            <li key={o.n} className={o.n === x.n ? 'is-new' : undefined}>
              <Link href={songHref(lang, o)} aria-current={o.n === x.n ? 'page' : undefined}>
                <span className="vt-n">{String(o.n).padStart(2, '0')}</span>
                <span className="vt-main"><span className="vt-title">{o.title}</span></span>
                <span className="vt-side"><span>{fmtLength(o.ms)}</span></span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="btn-row">
          <Link className="btn btn-ghost" href={albumHref(lang)}>{a.details} <ArrowRight size={14} /></Link>
        </div>
      </div>
    </main>
  )
}
