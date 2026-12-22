import BrandIcon from './BrandIcon'
import ShareButton from './ShareButton'
import { shareLabels } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import YouTubeLite from './YouTubeLite'
import { ChooseButton, PlayButton } from './Player'
import { CoverImage, ReleaseCard, type ReleaseView } from './Release'
import { ArrowRight, ArrowUpRight, Phone, Pin, Ticket } from './Icons'
import { countryName, dateParts, placeName, formatDate, type Dict, type Locale } from '@/lib/i18n'
import { href } from '@/lib/routes'
import { coverUrl } from '@/lib/links'
import { manager, site, streamingPlatforms, telUrl, whatsappUrl } from '@/lib/site'
import type { Concert, NewsItem } from '@/lib/seed'
import type { Video } from '@/lib/videos'
import type { Release } from '@/lib/music'
import { albumHref, albumText, latestAlbumTrack, songHref, vegerin, youtubeUrl, type AlbumTrack } from '@/lib/album'
import { abs, artistRef, eventLd, ldJson, personRef } from '@/lib/structured'
import { concertHref, hasPage } from '@/lib/concert-pages'
import { fmtLength } from '@/lib/pages-text'

type Base = { t: Dict; lang: Locale }

export function SectionHead({ kicker, title, as = 'h2', center, children }: { kicker: string; title: string; as?: 'h1' | 'h2'; center?: boolean; children?: React.ReactNode }) {
  const H = as
  return (
    <header className={`section-head${center ? ' is-center' : ''}`}>
      <p className="eyebrow">{kicker}</p>
      <H className="display">{title}</H>
      {children}
    </header>
  )
}

export function Rule() {
  return <div className="rule" aria-hidden><span /></div>
}

export function MoreLink({ to, label, external }: { to: string; label: string; external?: boolean }) {
  return external ? (
    <a className="more-link" href={to} target="_blank" rel="noopener">{label} <ArrowUpRight size={15} /></a>
  ) : (
    <Link className="more-link" href={to}>{label} <ArrowRight size={15} /></Link>
  )
}

export function PageHero({ kicker, title, lead, image, position = '50% 30%' }: { kicker: string; title: string; lead?: string; image?: string; position?: string }) {
  return (
    <section className={`page-hero${image ? ' has-image' : ''}`}>
      {image && (
        <div className="page-hero-img" aria-hidden>
          <Image src={image} alt="" fill priority fetchPriority="high" sizes="100vw" style={{ objectPosition: position }} />
        </div>
      )}
      <div className="container">
        <SectionHead kicker={kicker} title={title} as="h1">
          {lead && <p className="lead">{lead}</p>}
        </SectionHead>
      </div>
    </section>
  )
}

export function daysUntil(iso: string) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date())
  return Math.round((Date.parse(iso) - Date.parse(today)) / 86400000)
}

export function ConcertAction({ c, t }: { c: Concert; t: Dict }) {
  if (c.soldOut) return <span className="tag">{t.concerts.soldOut}</span>
  if (c.ticketUrl) return <a className="btn btn-primary btn-sm" href={c.ticketUrl} target="_blank" rel="noopener"><Ticket size={16} /> {t.concerts.tickets}</a>
  if (c.phone) return <a className="btn btn-ghost btn-sm" href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}><Phone size={15} /> {t.concerts.reserve}</a>
  return <span className="tag">{t.concerts.ticketsSoon}</span>
}

export function NextShow({ c, t, lang, more, detail }: Base & { c: Concert; more?: boolean; detail?: boolean }) {
  const d = dateParts(c.date, lang)
  const left = daysUntil(c.date)
  return (
    <article className="next-show">
      {c.poster && (
        <div className="next-show-poster">
          <Image src={c.poster} alt={`${t.concerts.poster}: Azad Bedran – ${placeName(c, lang)}`} fill sizes="(max-width: 900px) 80vw, 380px" />
        </div>
      )}
      <div className="next-show-body">
        <p className="eyebrow">{t.concerts.next} <span className="pill">{t.concerts.daysLeft(left)}</span></p>
        <div className="next-show-date">
          <span className="big-day">{d.day}</span>
          <span><strong>{d.month} {d.year}</strong><br />{d.weekday}{c.time ? ` · ${t.concerts.doors} ${c.time}` : ''}</span>
        </div>
        <h3 className="display">{hasPage(c) ? <Link href={concertHref(lang, c)}>{placeName(c, lang)}</Link> : placeName(c, lang)}</h3>
        <p className="next-show-venue">
          <Pin size={16} /> {c.venue ?? t.concerts.venueTba}{c.address ? `, ${c.address}` : ''}{c.city ? ` · ${countryName(c.country, lang)}` : ''}
        </p>
        <div className="btn-row">
          <ConcertAction c={c} t={t} />
          {c.phone && <span className="muted small">{c.phone}</span>}
          <ShareButton url={concertHref(lang, c)} title={`Azad Bedran – ${placeName(c, lang)} · ${formatDate(c.date, lang)}`} label={shareLabels[lang].share} copied={shareLabels[lang].copied} />
          {hasPage(c) && !detail && <MoreLink to={concertHref(lang, c)} label={t.concerts.info} />}
          {more && <MoreLink to={href(lang, 'concerts')} label={t.concerts.more} />}
        </div>
      </div>
    </article>
  )
}

export function ConcertList({ concerts, t, lang, past }: Base & { concerts: Concert[]; past?: boolean }) {
  return (
    <ol className={`concerts${past ? ' is-past' : ''}`}>
      {concerts.map((c) => {
        const d = dateParts(c.date, lang)
        return (
          <li key={c.id} className="concert">
            <time dateTime={c.date} className="concert-date">
              <span className="day">{d.day}</span>
              <span className="month">{d.month}<br />{d.year}</span>
            </time>
            <div className="concert-place">
              <strong>{hasPage(c) ? <Link href={concertHref(lang, c)}>{placeName(c, lang)}</Link> : placeName(c, lang)}</strong>
              <span>{c.city ? `${c.venue ? `${c.venue} · ` : past ? '' : `${t.concerts.venueTba} · `}${countryName(c.country, lang)}` : c.venue ?? t.concerts.venueTba}</span>
            </div>
            {!past && <div className="concert-action"><ConcertAction c={c} t={t} /></div>}
          </li>
        )
      })}
    </ol>
  )
}

export function LatestRelease({ r, t, label }: { r: ReleaseView; t: Dict; label?: string }) {
  const choose = { title: r.title, subtitle: r.credit ?? undefined, art: r.art, appleUrl: r.appleUrl, deezerUrl: r.deezerUrl }
  return (
    <div className="latest">
      <div className="latest-cover">
        <div className="latest-glow" aria-hidden style={{ backgroundImage: `url(${coverUrl(r.art, 100)})` }} />
        <CoverImage art={r.art} title={r.title} sizes="(max-width: 900px) 86vw, 520px" eager />
      </div>
      <div className="latest-body">
        <p className="eyebrow">{label ?? t.music.latest}</p>
        <h2 className="display xl">{r.title}</h2>
        <p className="latest-meta">{r.meta}{r.credit ? ` · ${r.credit}` : ''} · {r.year}</p>
        <p className="muted">{t.music.out}</p>
        <div className="btn-row">
          <PlayButton items={r.queue} label={`${t.player.preview} 0:30`} />
          <ChooseButton item={choose} label={t.choose.title} />
        </div>
      </div>
    </div>
  )
}

export function ReleaseGrid({ items, t, compact }: { items: ReleaseView[]; t: Dict; compact?: boolean }) {
  return (
    <div className={`release-grid${compact ? ' is-compact' : ''}`}>
      {items.map((r) => <ReleaseCard key={r.id} r={r} labels={{ play: t.player.preview, choose: t.choose.title }} />)}
    </div>
  )
}

export function PlatformStrip({ t }: { t: Dict }) {
  return (
    <div className="platform-strip">
      <p className="eyebrow">{t.platforms}</p>
      <ul>
        {streamingPlatforms().map((p) => (
          <li key={p.id}><a href={p.url} target="_blank" rel="noopener"><BrandIcon id={p.id} size={18} mono />{p.label}</a></li>
        ))}
      </ul>
    </div>
  )
}

// Eigene Vorschaubilder (public/images/vegerin) laden schneller als die von YouTube
const localPosters = new Set([...vegerin.tracks.map((x) => x.youtube), ...(vegerin.fullAlbum ? [vegerin.fullAlbum.youtube] : [])])

export function VideoGrid({ videos, t, lang, feature = true }: Base & { videos: Video[]; feature?: boolean }) {
  return (
    <div className={`video-grid${feature ? ' has-feature' : ''}`}>
      {videos.map((v, i) => (
        <figure key={v.id} className="video">
          <YouTubeLite id={v.id} title={v.title} playLabel={t.videos.play} eager={i === 0} poster={localPosters.has(v.id) ? `/images/vegerin/${v.id}.jpg` : undefined} />
          <figcaption>
            <strong>{v.title}</strong>
            {v.date && <span>{formatDate(v.date, lang)}{v.views ? ` · ${new Intl.NumberFormat(lang === 'ku' ? 'tr' : lang).format(v.views)} ${t.videos.views}` : ''}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Facts({ t }: { t: Dict }) {
  return (
    <dl className="facts">
      {t.bio.facts.map((f) => (
        <div key={f.label}><dt>{f.value.replace('+', '')}{f.value.endsWith('+') && <span className="plus">+</span>}</dt><dd>{f.label}</dd></div>
      ))}
    </dl>
  )
}

export function NewsGrid({ news, t, lang }: Base & { news: NewsItem[] }) {
  return (
    <div className="news-grid">
      {news.map((n) => (
        <Link key={n.id} href={`${href(lang, 'news')}/${n.id}`} className="news-card">
          <div className="news-img">
            {n.image && <Image src={n.image} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" />}
          </div>
          <time dateTime={n.date}>{formatDate(n.date, lang)}</time>
          <h3>{n.title[lang]}</h3>
          <p>{n.body[lang]}</p>
          <span className="more-link">{t.news.read} <ArrowRight size={15} /></span>
        </Link>
      ))}
    </div>
  )
}

export function ManagerCard({ t }: { t: Dict }) {
  return (
    <div className="manager">
      <div className="manager-photo">
        <Image src={manager.photo} alt={manager.name} fill sizes="(max-width: 720px) 40vw, 220px" />
      </div>
      <div className="manager-body">
        <p className="eyebrow">{t.contact.role}</p>
        <h3 className="display">{manager.name}</h3>
        <p className="manager-phone"><a href={telUrl}>{manager.phone}</a></p>
        <div className="btn-row">
          <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noopener"><BrandIcon id="whatsapp" size={17} mono /> {t.contact.whatsapp}</a>
          <a className="btn btn-ghost" href={telUrl}><Phone size={16} /> {t.contact.call}</a>
        </div>
      </div>
    </div>
  )
}

export function SocialList({ t }: { t: Dict }) {
  return (
    <div className="social-list">
      <p className="eyebrow">{t.contact.follow}</p>
      <ul>
        {site.socials.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noopener"><span>{s.label}</span><span className="muted">{s.handle}</span><ArrowUpRight size={16} /></a>
          </li>
        ))}
      </ul>
    </div>
  )
}


export function ArtistJsonLd({ upcoming, releases, lang, description }: { upcoming: Concert[]; releases: Release[]; lang: Locale; description: string }) {
  const sameAs = [...site.socials.map((s) => s.url), ...streamingPlatforms().map((p) => p.url), ...site.profiles]
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: ['azadbedran.com', 'Азад Бедран'],
        inLanguage: ['ku', 'tr', 'en', 'ru'],
        publisher: personRef,
      },
      {
        // Die Person (für Googles Knowledge Panel): Daten laut Biografie-Quellen (lib/i18n.ts, bioSources)
        '@type': 'Person',
        ...personRef,
        name: site.name,
        alternateName: 'Азад Бедран',
        url: `${site.url}/${lang}`,
        mainEntityOfPage: `${site.url}/${lang}/biography`,
        description,
        image: [abs('/images/azad-portrait-close.jpg'), abs(`/og/${lang}.jpg`)],
        birthDate: '1993-02-02',
        birthPlace: { '@type': 'Place', name: 'Siverek, Şanlıurfa', address: { '@type': 'PostalAddress', addressLocality: 'Siverek', addressRegion: 'Şanlıurfa', addressCountry: 'TR' } },
        homeLocation: { '@type': 'Place', name: 'Diyarbakır (Amed)', address: { '@type': 'PostalAddress', addressLocality: 'Diyarbakır', addressCountry: 'TR' } },
        jobTitle: 'Singer, songwriter and saz player',
        knowsLanguage: ['ku', 'tr'],
        memberOf: artistRef,
        sameAs,
      },
      {
        '@type': 'MusicGroup',
        ...artistRef,
        name: site.name,
        alternateName: 'Азад Бедран',
        url: `${site.url}/${lang}`,
        description,
        image: [abs(`/og/${lang}.jpg`), abs('/images/azad-portrait-close.jpg')],
        genre: ['Kurdish music', 'Kurdish folk', 'Dengbêj'],
        member: personRef,
        foundingLocation: { '@type': 'Place', name: 'Diyarbakır (Amed)', address: { '@type': 'PostalAddress', addressCountry: 'TR' } },
        sameAs,
        album: [
          { '@type': 'MusicAlbum', name: vegerin.title, url: `${site.url}${albumHref(lang)}`, datePublished: vegerin.releaseDate, numTracks: vegerin.tracks.length, image: abs(`/images/vegerin/${vegerin.fullAlbum?.youtube ?? vegerin.tracks[5].youtube}.jpg`), byArtist: artistRef },
          ...releases.filter((r) => r.type !== 'single' && r.title !== vegerin.title).map((r) => ({
            '@type': 'MusicAlbum',
            name: r.title,
            datePublished: r.date,
            url: r.appleUrl,
            image: coverUrl(r.art, 600),
            numTracks: r.tracks,
            byArtist: artistRef,
          })),
        ],
        event: upcoming.map((c) => eventLd(c, lang)),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />
}

const creditLine = (tr: AlbumTrack, lang: Locale) => tr.credits.map((c) => `${albumText[lang].roles[c.role]}: ${c.name}`).join(' · ')

// Neues Album „Vegerîn“: neuestes Lied als Video, darunter alle bisher erschienenen Lieder mit YouTube-Link
export function AlbumSpotlight({ t, lang, eager }: Base & { eager?: boolean }) {
  const a = albumText[lang]
  const latest = latestAlbumTrack()
  const full = vegerin.fullAlbum
  const main = full ? { id: full.youtube, title: `Azad Bedran – ${vegerin.title} (${a.fullLabel})` } : { id: latest.youtube, title: `Azad Bedran – ${latest.title}` }
  return (
    <div className="vegerin" id="vegerin">
      <div className="vegerin-media">
        <YouTubeLite id={main.id} title={main.title} playLabel={a.play} poster={`/images/vegerin/${main.id}.jpg`} eager={eager} />
      </div>
      <div className="vegerin-body">
        <p className="eyebrow">{a.kicker} · {vegerin.year} <span className="pill">{full ? a.fullLabel : `${a.newSingle}: ${latest.title}`}</span></p>
        <h2 className="display xl">{vegerin.title}</h2>
        <p className="lead">{full ? a.leadFull(vegerin.tracks.length) : a.lead(latest.title, latest.n)}</p>
        {!full && <p className="vt-credit">{creditLine(latest, lang)}</p>}
        <h3 className="vegerin-sub">{full ? a.tracklist : a.released} · {vegerin.tracks.length}</h3>
        <ol className="vegerin-tracks">
          {[...vegerin.tracks].sort((x, y) => x.n - y.n).map((tr) => (
            <li key={tr.n} className={!full && tr === latest ? 'is-new' : undefined}>
              <Link href={songHref(lang, tr)}>
                <span className="vt-n">{String(tr.n).padStart(2, '0')}</span>
                <span className="vt-main">
                  <span className="vt-title">{tr.title}</span>
                  <span className="vt-credit">{creditLine(tr, lang)}</span>
                </span>
                <span className="vt-side">
                  <time dateTime={tr.date}>{formatDate(tr.date, lang)}</time>
                  <span className="vt-yt">{fmtLength(tr.ms)} <ArrowRight size={14} /></span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="btn-row">
          <a className="btn btn-primary" href={youtubeUrl(main.id)} target="_blank" rel="noopener"><BrandIcon id="youtube" size={18} mono /> {full ? a.watchFull : a.watch}</a>
          <Link className="btn btn-ghost" href={albumHref(lang)}>{a.details} <ArrowRight size={14} /></Link>
        </div>
      </div>
    </div>
  )
}
