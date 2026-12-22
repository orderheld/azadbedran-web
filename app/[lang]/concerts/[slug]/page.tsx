import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import { ArrowRight, ArrowUpRight, Phone, Pin, Ticket } from '@/components/Icons'
import { ConcertList, ManagerCard, SectionHead, daysUntil } from '@/components/sections'
import { countryName, dateParts, formatDate, isLocale, locales, placeName } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { href } from '@/lib/routes'
import { shareLabels } from '@/lib/seo'
import { concertExtras, concertHref, concertSlug, formatPrice, hasPage, mapsUrl } from '@/lib/concert-pages'
import { concertPage } from '@/lib/pages-text'
import { breadcrumbLd, eventLd, ldJson } from '@/lib/structured'
import { getConcerts, loadDict } from '@/lib/content'

export const revalidate = 3600

async function find(slug: string) {
  const { upcoming, past } = await getConcerts()
  const c = [...upcoming, ...past].find((x) => hasPage(x) && concertSlug(x) === slug)
  return c ? { c, upcoming, isPast: !upcoming.includes(c) } : null
}

export async function generateStaticParams() {
  // Alle Konzerte mit eigener Seite, auch vergangene (die sind noindex, Links darauf sollen aber nicht ins Leere führen)
  const { upcoming, past } = await getConcerts()
  return locales.flatMap((lang) => [...upcoming, ...past].filter(hasPage).map((c) => ({ lang, slug: concertSlug(c) })))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/concerts/[slug]'>) {
  const { lang, slug } = await params
  if (!isLocale(lang)) return {}
  const r = await find(slug)
  if (!r) return {}
  const { c, isPast } = r
  const p = concertPage[lang]
  const city = placeName(c, lang)
  const meta = pageMeta(lang, `/concerts/${slug}`, p.title(city, formatDate(c.date, lang)), p.description(city, formatDate(c.date, lang), c.venue ?? ''), c.poster ? { url: c.poster, alt: `Azad Bedran – ${city}` } : undefined)
  // Vergangene Konzerte bleiben erreichbar (Links), sollen aber nicht mehr in der Suche erscheinen
  return isPast ? { ...meta, robots: { index: false, follow: true } } : meta
}

export default async function ConcertPage({ params }: PageProps<'/[lang]/concerts/[slug]'>) {
  const { lang, slug } = await params
  if (!isLocale(lang)) notFound()
  const r = await find(slug)
  if (!r) notFound()
  const { c, upcoming, isPast } = r
  const t = await loadDict(lang)
  const p = concertPage[lang]
  const x = concertExtras[c.id]
  const d = dateParts(c.date, lang)
  const city = placeName(c, lang)
  const date = formatDate(c.date, lang)
  const others = upcoming.filter((o) => o.id !== c.id)

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      ...(isPast ? [] : [eventLd(c, lang)]),
      breadcrumbLd(lang, [{ name: t.nav.concerts, path: href(lang, 'concerts') }, { name: `${city} · ${date}`, path: concertHref(lang, c) }]),
    ],
  }

  return (
    <main className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href={href(lang)}>{t.home}</Link><span aria-hidden>/</span><Link href={href(lang, 'concerts')}>{t.nav.concerts}</Link><span aria-hidden>/</span><span aria-current="page">{city}</span>
        </nav>
        <div className="detail-grid is-poster">
          {c.poster && (
            <div className="detail-poster">
              <Image src={c.poster} alt={`${t.concerts.poster}: Azad Bedran – ${city}, ${date}`} fill priority fetchPriority="high" sizes="(max-width: 900px) 80vw, 420px" />
            </div>
          )}
          <div className="detail-body">
            <p className="eyebrow">{t.concerts.kicker}{!isPast && <> <span className="pill">{t.concerts.daysLeft(daysUntil(c.date))}</span></>}</p>
            <h1 className="display xl">Azad Bedran <span className="detail-sub">{city}</span></h1>
            <div className="next-show-date">
              <span className="big-day">{d.day}</span>
              <span><strong>{d.month} {d.year}</strong><br />{d.weekday}{c.time ? ` · ${t.concerts.doors} ${c.time}` : ''}</span>
            </div>
            <p className="next-show-venue"><Pin size={16} /> {c.venue}{c.address ? `, ${c.address}` : ''} · {countryName(c.country, lang)}</p>
            {isPast ? (
              <p className="lead">{p.past}</p>
            ) : (
              <div className="btn-row">
                {c.ticketUrl && <a className="btn btn-primary" href={c.ticketUrl} target="_blank" rel="noopener"><Ticket size={16} /> {x?.ticketShop ? p.ticketsAt(x.ticketShop) : t.concerts.tickets}</a>}
                {c.phone && <a className={`btn ${c.ticketUrl ? 'btn-ghost' : 'btn-primary'}`} href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}><Phone size={15} /> {t.concerts.reserve} {c.phone}</a>}
                <ShareButton url={concertHref(lang, c)} title={`Azad Bedran – ${city} · ${date}`} label={shareLabels[lang].share} copied={shareLabels[lang].copied} />
              </div>
            )}
          </div>
        </div>

        <div className="detail-text">
          <p>{p.intro(city, date, c.venue ?? '', c.time)}</p>
        </div>

        <dl className="detail-facts is-wide">
          <div><dt>{p.facts.date}</dt><dd>{d.weekday}, {date}</dd></div>
          {c.time && <div><dt>{p.facts.time}</dt><dd>{c.time}</dd></div>}
          <div><dt>{p.facts.venue}</dt><dd>{c.venue}</dd></div>
          {c.address && <div><dt>{p.facts.address}</dt><dd>{c.address} · <a href={mapsUrl(c)} target="_blank" rel="noopener">{p.map} <ArrowUpRight size={12} /></a></dd></div>}
          <div><dt>{p.facts.country}</dt><dd>{countryName(c.country, lang)}</dd></div>
          {x?.price && <div><dt>{p.facts.price}</dt><dd>{c.ticketUrl ? `${p.from} ` : ''}{formatPrice(lang, x.price.value, x.price.currency)}{x.price.note ? ` · ${x.price.note[lang]}` : ''}</dd></div>}
          {c.ticketUrl && <div><dt>{p.facts.tickets}</dt><dd><a href={c.ticketUrl} target="_blank" rel="noopener">{x?.ticketShop ?? t.concerts.tickets} <ArrowUpRight size={12} /></a></dd></div>}
          {c.phone && <div><dt>{p.facts.reserve}</dt><dd><a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a></dd></div>}
          {x?.lineup && <div className="is-full"><dt>{p.facts.lineup}</dt><dd>{x.lineup.join(', ')}</dd></div>}
        </dl>

        {others.length > 0 && (
          <>
            <h2 className="sub-head">{p.others}</h2>
            <ConcertList concerts={others} t={t} lang={lang} />
          </>
        )}
        <div className="btn-row">
          <Link className="btn btn-ghost" href={href(lang, 'concerts')}>{t.concerts.more} <ArrowRight size={14} /></Link>
        </div>
      </div>
      <section className="section section-contact">
        <div className="container contact-grid">
          <SectionHead kicker={t.concerts.booking} title={t.contact.title}><p className="lead">{t.contact.text}</p></SectionHead>
          <ManagerCard t={t} />
        </div>
      </section>
    </main>
  )
}
