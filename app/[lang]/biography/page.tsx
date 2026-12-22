import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Facts, PageHero, Rule } from '@/components/sections'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icons'
import { bioSources, formatDate, isLocale, placeName } from '@/lib/i18n'
import { href } from '@/lib/routes'
import { albumHref, vegerin } from '@/lib/album'
import { bioSeo, faqTitle, faqs } from '@/lib/pages-text'
import { breadcrumbLd, ldJson, personRef } from '@/lib/structured'
import { pageMeta } from '@/lib/meta'
import { images, site } from '@/lib/site'
import { getConcerts, loadDict } from '@/lib/content'

export const revalidate = 3600

export async function generateMetadata({ params }: PageProps<'/[lang]/biography'>) {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return pageMeta(lang, '/biography', bioSeo[lang].title, bioSeo[lang].description, { url: images.portrait.src, width: images.portrait.width, height: images.portrait.height, alt: 'Azad Bedran' })
}

export default async function BioPage({ params }: PageProps<'/[lang]/biography'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = await loadDict(lang)
  const { upcoming } = await getConcerts()
  const next = upcoming[0]
  const list = faqs(lang, {
    next: next ? `${formatDate(next.date, lang)}, ${placeName(next, lang)}${next.venue ? ` (${next.venue})` : ''}` : null,
    concertsUrl: href(lang, 'concerts'), albumUrl: albumHref(lang), contactUrl: href(lang, 'contact'),
  })
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', url: `${site.url}/${lang}/biography`, name: bioSeo[lang].title, inLanguage: lang, mainEntity: personRef, about: personRef },
      { '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      breadcrumbLd(lang, [{ name: t.nav.bio, path: href(lang, 'bio') }]),
    ],
  }
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <PageHero kicker={t.bio.kicker} title={t.bio.title} lead={t.bio.lead} image={images.hero.src} position="60% 30%" />
      <section className="section section-tight">
        <div className="container bio-layout">
          <aside className="bio-aside">
            <div className="bio-portrait"><Image src={images.portrait.src} alt="Azad Bedran" fill sizes="(max-width: 900px) 90vw, 380px" /></div>
            <Facts t={t} />
          </aside>
          <article className="bio-text">
            {t.bio.sections.map((s, i) => (
              <section key={s.h}>
                <h2 className="display"><span className="bio-num">{String(i + 1).padStart(2, '0')}</span>{s.h}</h2>
                {s.p.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </section>
            ))}
          </article>
        </div>
      </section>
      <section className="section bio-quote">
        <figure className="container">
          <blockquote className="display">“Sanat hakikatin arayışıdır.”</blockquote>
          {lang !== 'tr' && <p className="lead">{t.bio.quote}</p>}
          <figcaption>Azad Bedran · Medgündem, 2018</figcaption>
        </figure>
      </section>
      <section className="section section-dark">
        <div className="container">
          <p className="eyebrow center">{t.bio.timelineTitle}</p>
          <Rule />
          <ol className="timeline">
            {t.bio.timeline.map((e) => (
              <li key={e.year}><span className="tl-year display">{e.year}</span><span>{e.text}</span></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container faq">
          <h2 className="display">{faqTitle[lang]}</h2>
          {list.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
          <div className="btn-row">
            <Link className="btn btn-primary" href={href(lang, 'concerts')}>{t.nav.concerts} <ArrowRight size={14} /></Link>
            <Link className="btn btn-ghost" href={albumHref(lang)}>{vegerin.title} <ArrowRight size={14} /></Link>
            <Link className="btn btn-ghost" href={href(lang, 'contact')}>{t.nav.contact} <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-tight">
        <div className="container sources">
          <p className="eyebrow">{t.bio.sources}</p>
          <ul>{bioSources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
        </div>
      </section>
    </main>
  )
}
