import Link from 'next/link'
import { notFound } from 'next/navigation'
import BrandIcon from '@/components/BrandIcon'
import YouTubeLite from '@/components/YouTubeLite'
import { ArrowRight, ArrowUpRight } from '@/components/Icons'
import { formatDate, isLocale } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { href } from '@/lib/routes'
import { site } from '@/lib/site'
import { albumHref, albumLinks, albumText, songHref, vegerin, youtubeUrl } from '@/lib/album'
import { albumPage, fmtLength } from '@/lib/pages-text'
import { abs, artistRef, breadcrumbLd, isoDuration, ldJson } from '@/lib/structured'
import { loadDict } from '@/lib/content'

const cover = `/images/vegerin/${vegerin.fullAlbum?.youtube ?? vegerin.tracks[vegerin.tracks.length - 1].youtube}.jpg`
const totalMs = vegerin.tracks.reduce((s, x) => s + x.ms, 0)

export async function generateMetadata({ params }: PageProps<'/[lang]/music/vegerin'>) {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const p = albumPage[lang]
  return pageMeta(lang, '/music/vegerin', p.title, p.description, { url: cover, width: 1280, height: 720, alt: `Azad Bedran – ${vegerin.title}` })
}

export default async function VegerinPage({ params }: PageProps<'/[lang]/music/vegerin'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = await loadDict(lang)
  const p = albumPage[lang]
  const a = albumText[lang]
  const tracks = [...vegerin.tracks].sort((x, y) => x.n - y.n)
  const full = vegerin.fullAlbum
  const first = tracks.reduce((m, x) => (x.date < m.date ? x : m))

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MusicAlbum',
        '@id': `${site.url}/music/vegerin#album`,
        name: vegerin.title,
        url: `${site.url}${albumHref(lang)}`,
        image: abs(cover),
        datePublished: vegerin.releaseDate,
        numTracks: tracks.length,
        duration: isoDuration(totalMs),
        inLanguage: 'ku',
        genre: ['Kurdish music', 'Kurdish folk'],
        byArtist: { '@type': 'MusicGroup', ...artistRef, name: site.name },
        sameAs: Object.values(vegerin.links),
        track: {
          '@type': 'ItemList',
          numberOfItems: tracks.length,
          itemListElement: tracks.map((x) => ({
            '@type': 'ListItem',
            position: x.n,
            item: { '@type': 'MusicRecording', name: x.title, url: `${site.url}${songHref(lang, x)}`, duration: isoDuration(x.ms), isrcCode: x.isrc, byArtist: artistRef },
          })),
        },
      },
      ...(full
        ? [{
            '@type': 'VideoObject',
            name: `Azad Bedran – ${vegerin.title} (Full Album)`,
            description: p.description,
            thumbnailUrl: abs(`/images/vegerin/${full.youtube}.jpg`),
            uploadDate: full.date,
            duration: isoDuration(totalMs),
            contentUrl: youtubeUrl(full.youtube),
            embedUrl: `https://www.youtube-nocookie.com/embed/${full.youtube}`,
          }]
        : []),
      breadcrumbLd(lang, [{ name: t.nav.music, path: href(lang, 'music') }, { name: vegerin.title, path: albumHref(lang) }]),
    ],
  }

  return (
    <main className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href={href(lang)}>{t.home}</Link><span aria-hidden>/</span><Link href={href(lang, 'music')}>{t.nav.music}</Link><span aria-hidden>/</span><span aria-current="page">{vegerin.title}</span>
        </nav>
        <div className="detail-grid">
          <div className="detail-media">
            <YouTubeLite id={full?.youtube ?? first.youtube} title={`Azad Bedran – ${vegerin.title}`} playLabel={a.play} poster={cover} eager />
          </div>
          <div className="detail-body">
            <p className="eyebrow">{p.kicker}</p>
            <h1 className="display xl">{vegerin.title}</h1>
            <p className="detail-by">Azad Bedran</p>
            <dl className="detail-facts">
              <div><dt>{p.facts.released}</dt><dd>{formatDate(vegerin.releaseDate, lang)}</dd></div>
              <div><dt>{p.facts.songs}</dt><dd>{tracks.length}</dd></div>
              <div><dt>{p.facts.length}</dt><dd>{fmtLength(totalMs)}</dd></div>
              <div><dt>{p.facts.firstVideo}</dt><dd>{formatDate(first.date, lang)}</dd></div>
            </dl>
            <p className="eyebrow detail-listen">{p.listen}</p>
            <ul className="detail-platforms">
              {albumLinks().map((l) => (
                <li key={l.id}><a href={l.url} target="_blank" rel="noopener"><BrandIcon id={l.id} size={18} />{l.label}<ArrowUpRight size={13} /></a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-text">
          {p.intro.map((x) => <p key={x.slice(0, 20)}>{x}</p>)}
        </div>

        <h2 className="sub-head">{p.songsHead} · {tracks.length}</h2>
        <ol className="vegerin-tracks detail-tracks">
          {tracks.map((x) => (
            <li key={x.n}>
              <Link href={songHref(lang, x)}>
                <span className="vt-n">{String(x.n).padStart(2, '0')}</span>
                <span className="vt-main">
                  <span className="vt-title">{x.title}</span>
                  <span className="vt-credit">{x.credits.map((c) => `${a.roles[c.role]}: ${c.name}`).join(' · ')}</span>
                </span>
                <span className="vt-side"><span>{fmtLength(x.ms)}</span><span className="vt-yt">{p.song} <ArrowRight size={14} /></span></span>
              </Link>
            </li>
          ))}
        </ol>

        <div className="btn-row">
          {full && <a className="btn btn-primary" href={youtubeUrl(full.youtube)} target="_blank" rel="noopener"><BrandIcon id="youtube" size={18} mono /> {p.fullVideo}</a>}
          <Link className="btn btn-ghost" href={href(lang, 'music')}>{p.allMusic} <ArrowRight size={14} /></Link>
        </div>
      </div>
    </main>
  )
}
