// Texte der Einzelseiten (Album, Lieder, Konzerte), der häufigen Fragen und der Brotkrumen-Navigation.
// Nur belegte Fakten: Daten und Credits aus lib/album.ts und lib/seed.ts (Quellen dort).

import type { Locale } from './i18n'
import { formatDate } from './i18n'
import type { AlbumTrack, Credit } from './album'

export const fmtLength = (ms: number) => {
  const s = Math.round(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const names = (cs: Credit[], roles: Credit['role'][]) => cs.filter((c) => roles.includes(c.role)).map((c) => c.name).join(', ')

export const crumbs: Record<Locale, { home: string }> = {
  ku: { home: 'Destpêk' },
  tr: { home: 'Ana sayfa' },
  en: { home: 'Home' },
  ru: { home: 'Главная' },
}

type AlbumPageText = {
  title: string
  description: string
  kicker: string
  intro: string[]
  facts: { released: string; songs: string; length: string; firstVideo: string }
  listen: string
  songsHead: string
  song: string
  fullVideo: string
  more: string
  allMusic: string
}

export const albumPage: Record<Locale, AlbumPageText> = {
  ku: {
    title: 'Vegerîn – Albûma Azad Bedran (2026): Stran û Klîp',
    description: 'Albûma Azad Bedran “Vegerîn” (2026): 6 stran, ji “Şam Şekire” heta “Gulperîya Zozanan”. Gotin, muzîk, aranje, klîp û lînkên Spotify, Apple Music û YouTubeê.',
    kicker: 'Albûm · 2026',
    intro: [
      'Vegerîn albûma Azad Bedran a sala 2026an e. Şeş stranên wê di navbera 8ê Cotmehê û 20ê Mijdara 2026an de yek bi yek wek klîpên fermî li kanala YouTubeê ya Azad Bedran derketin. Di 22yê Mijdarê de albûm li Spotify, Apple Music, Deezer û platformên din derket; ji 15ê Berfanbara 2026an ve albûma temam bi yek vîdyoyê li YouTubeê ye.',
      'Muzîka “Ax Welat” û “Gulperîya Zozanan” ji Azad Bedran bi xwe ye, gotinên herduyan ji Berîvan Zînzal in. Stranên din ji Mamoste Sedran, Rezan Koç û Mustafa Gazi (Seyda) ne; aranje ji Serkan Tanık, Ömer İçener, Azad Yılmaz û Roni Aran in.',
    ],
    facts: { released: 'Derketin', songs: 'Stran', length: 'Dirêjahî', firstVideo: 'Klîpa yekem' },
    listen: 'Albûmê guhdarî bike',
    songsHead: 'Stranên albûmê',
    song: 'Rûpela stranê',
    fullVideo: 'Albûma temam li YouTubeê',
    more: 'Hemû stranên Vegerînê',
    allMusic: 'Hemû muzîk',
  },
  tr: {
    title: 'Vegerîn – Azad Bedran Albümü (2026): Şarkılar ve Klipler',
    description: 'Azad Bedran’ın “Vegerîn” albümü (2026): “Şam Şekire”den “Gulperîya Zozanan”a 6 şarkı. Söz, müzik, aranje, klipler ve Spotify, Apple Music, YouTube linkleri.',
    kicker: 'Albüm · 2026',
    intro: [
      'Vegerîn, Azad Bedran’ın 2026 albümü. Albümün altı şarkısı 8 Ekim – 20 Kasım 2026 arasında tek tek resmî klip olarak Azad Bedran’ın YouTube kanalında yayımlandı. Albüm 22 Kasım’da Spotify, Apple Music, Deezer ve diğer platformlarda çıktı; 15 Aralık 2026’dan beri albümün tamamı tek video olarak YouTube’da.',
      '“Ax Welat” ve “Gulperîya Zozanan”ın müziği Azad Bedran’ın kendisine, sözleri Berîvan Zînzal’a ait. Diğer şarkılar Mamoste Sedran, Rezan Koç ve Mustafa Gazi (Seyda) imzalı; aranjeler Serkan Tanık, Ömer İçener, Azad Yılmaz ve Roni Aran’a ait.',
    ],
    facts: { released: 'Çıkış', songs: 'Şarkı', length: 'Süre', firstVideo: 'İlk klip' },
    listen: 'Albümü dinle',
    songsHead: 'Albümdeki şarkılar',
    song: 'Şarkı sayfası',
    fullVideo: 'Albümün tamamı YouTube’da',
    more: 'Vegerîn’in tüm şarkıları',
    allMusic: 'Tüm müzik',
  },
  en: {
    title: 'Vegerîn – Azad Bedran Album (2026): Songs & Videos',
    description: 'Azad Bedran’s album “Vegerîn” (2026): 6 songs from “Şam Şekire” to “Gulperîya Zozanan” with credits, official videos and Spotify, Apple Music and YouTube links.',
    kicker: 'Album · 2026',
    intro: [
      'Vegerîn is Azad Bedran’s 2026 album. Its six songs were released one by one as official videos on Azad Bedran’s YouTube channel between 8 October and 20 November 2026. On 22 November the album came out on Spotify, Apple Music, Deezer and the other platforms, and since 15 December 2026 the full album has also been on YouTube as a single video.',
      'Azad Bedran wrote the music for “Ax Welat” and “Gulperîya Zozanan” himself; the lyrics of both are by Berîvan Zînzal. The other songs are by Mamoste Sedran, Rezan Koç and Mustafa Gazi (Seyda), with arrangements by Serkan Tanık, Ömer İçener, Azad Yılmaz and Roni Aran.',
    ],
    facts: { released: 'Released', songs: 'Songs', length: 'Length', firstVideo: 'First video' },
    listen: 'Listen to the album',
    songsHead: 'Tracklist',
    song: 'Song page',
    fullVideo: 'Full album on YouTube',
    more: 'All songs from Vegerîn',
    allMusic: 'All music',
  },
  ru: {
    title: 'Vegerîn – альбом Азада Бедрана (2026): песни и клипы',
    description: 'Альбом Азада Бедрана «Vegerîn» (2026): 6 песен – от «Şam Şekire» до «Gulperîya Zozanan». Авторы слов и музыки, аранжировка, клипы, Spotify, Apple Music и YouTube.',
    kicker: 'Альбом · 2026',
    intro: [
      'Vegerîn – альбом Азада Бедрана 2026 года. Шесть его песен с 8 октября по 20 ноября 2026 года выходили одна за другой как официальные клипы на YouTube-канале Азада Бедрана. 22 ноября альбом вышел на Spotify, Apple Music, Deezer и других платформах, а с 15 декабря 2026 года весь альбом одним видео доступен на YouTube.',
      'Музыку к «Ax Welat» и «Gulperîya Zozanan» написал сам Азад Бедран, слова обеих песен – Берыван Зинзал. Остальные песни – Мамосте Седрана, Резана Коча и Мустафы Гази (Сейда); аранжировки – Серкан Танык, Омер Иченер, Азад Йылмаз и Рони Аран.',
    ],
    facts: { released: 'Дата выхода', songs: 'Песен', length: 'Длительность', firstVideo: 'Первый клип' },
    listen: 'Слушать альбом',
    songsHead: 'Песни альбома',
    song: 'Страница песни',
    fullVideo: 'Весь альбом на YouTube',
    more: 'Все песни альбома Vegerîn',
    allMusic: 'Вся музыка',
  },
}

type SongText = {
  title: (s: AlbumTrack) => string
  description: (s: AlbumTrack) => string
  kicker: (n: number) => string
  intro: (s: AlbumTrack) => string
  facts: { album: string; track: string; video: string; platforms: string; length: string; lyrics: string; music: string; both: string; arr: string; director: string }
  listen: string
  watch: string
  quoteBy: string
  noLyrics: string
}

const by = (s: AlbumTrack, roles: Credit['role'][]) => names(s.credits, roles)

export const songPage: Record<Locale, SongText> = {
  ku: {
    title: (s) => `${s.title} – Strana Azad Bedran (Vegerîn)`,
    description: (s) => `“${s.title}”, strana ${s.n}. ya albûma Azad Bedran “Vegerîn” (2026). Gotin & muzîk: ${by(s, ['both', 'lyrics', 'music'])}. Klîpa fermî, Spotify, Apple Music û YouTube.`,
    kicker: (n) => `Vegerîn · Strana ${n}.`,
    intro: (s) => `“${s.title}” strana ${s.n}. ya albûma Azad Bedran “Vegerîn” e. Klîpa fermî di ${formatDate(s.date, 'ku')} de li kanala YouTubeê ya Azad Bedran derket${s.director ? `; derhênerê klîbê ${s.director} e` : ''}. Ji 22yê Mijdara 2026an ve stran bi albûmê re li ser hemû platforman e.`,
    facts: { album: 'Albûm', track: 'Strana', video: 'Klîp derket', platforms: 'Li platforman', length: 'Dirêjahî', lyrics: 'Gotin', music: 'Muzîk', both: 'Gotin & muzîk', arr: 'Aranje', director: 'Derhêner' },
    listen: 'Guhdarî bike',
    watch: 'Klîpa fermî',
    quoteBy: 'Azad Bedran li ser stranê',
    noLyrics: 'Gotinên stranê li vir nayên weşandin; ji bo wan destûra xwediyê mafan pêwîst e.',
  },
  tr: {
    title: (s) => `${s.title} – Azad Bedran | Şarkı ve Klip`,
    description: (s) => `“${s.title}”, Azad Bedran’ın “Vegerîn” (2026) albümünün ${s.n}. şarkısı. Söz & müzik: ${by(s, ['both', 'lyrics', 'music'])}. Resmî klip, Spotify, Apple Music ve YouTube.`,
    kicker: (n) => `Vegerîn · ${n}. şarkı`,
    intro: (s) => `“${s.title}”, Azad Bedran’ın “Vegerîn” albümünün ${s.n}. şarkısı. Resmî klip ${formatDate(s.date, 'tr')} tarihinde Azad Bedran’ın YouTube kanalında yayımlandı${s.director ? `; klibin yönetmeni ${s.director}` : ''}. Şarkı, 22 Kasım 2026’dan beri albümle birlikte tüm platformlarda.`,
    facts: { album: 'Albüm', track: 'Şarkı', video: 'Klip yayını', platforms: 'Platformlarda', length: 'Süre', lyrics: 'Söz', music: 'Müzik', both: 'Söz & müzik', arr: 'Aranje', director: 'Yönetmen' },
    listen: 'Dinle',
    watch: 'Resmî klip',
    quoteBy: 'Azad Bedran şarkı hakkında',
    noLyrics: 'Şarkı sözleri burada yayımlanmıyor; bunun için hak sahibinin izni gerekiyor.',
  },
  en: {
    title: (s) => `${s.title} – Azad Bedran | Song & Video`,
    description: (s) => `“${s.title}”, track ${s.n} of Azad Bedran’s album “Vegerîn” (2026). Lyrics & music: ${by(s, ['both', 'lyrics', 'music'])}. Official video, Spotify, Apple Music and YouTube.`,
    kicker: (n) => `Vegerîn · Track ${n}`,
    intro: (s) => `“${s.title}” is track ${s.n} of Azad Bedran’s album “Vegerîn”. The official video was released on ${formatDate(s.date, 'en')} on Azad Bedran’s YouTube channel${s.director ? `, directed by ${s.director}` : ''}. Since 22 November 2026 the song has been on all platforms together with the album.`,
    facts: { album: 'Album', track: 'Track', video: 'Video released', platforms: 'On platforms', length: 'Length', lyrics: 'Lyrics', music: 'Music', both: 'Lyrics & music', arr: 'Arrangement', director: 'Director' },
    listen: 'Listen',
    watch: 'Official video',
    quoteBy: 'Azad Bedran on the song',
    noLyrics: 'The lyrics are not published here; that requires permission from the rights holder.',
  },
  ru: {
    title: (s) => `${s.title} – Азад Бедран: песня и клип`,
    description: (s) => `«${s.title}» – ${s.n}-я песня альбома Азада Бедрана «Vegerîn» (2026). Слова и музыка: ${by(s, ['both', 'lyrics', 'music'])}. Клип, Spotify, Apple Music, YouTube.`,
    kicker: (n) => `Vegerîn · Песня ${n}`,
    intro: (s) => `«${s.title}» – ${s.n}-я песня альбома Азада Бедрана «Vegerîn». Официальный клип вышел ${formatDate(s.date, 'ru')} года на YouTube-канале Азада Бедрана${s.director ? `, режиссёр – ${s.director}` : ''}. С 22 ноября 2026 года песня вместе с альбомом доступна на всех платформах.`,
    facts: { album: 'Альбом', track: 'Песня', video: 'Клип вышел', platforms: 'На платформах', length: 'Длительность', lyrics: 'Слова', music: 'Музыка', both: 'Слова и музыка', arr: 'Аранжировка', director: 'Режиссёр' },
    listen: 'Слушать',
    watch: 'Официальный клип',
    quoteBy: 'Азад Бедран о песне',
    noLyrics: 'Текст песни здесь не публикуется: для этого нужно разрешение правообладателя.',
  },
}

// Zitat von Azad zu „Kes pê Nizane“ (Instagram-Story @azadbedran, 02.11.2026, siehe News 7 in lib/seed.ts)
export const songQuotes: Record<string, Record<Locale, string>> = {
  'kes-pe-nizane': {
    ku: 'Em bi mamoste Rezan re gelek stran çêkirine. Hestê xwe yê xweş û ji xwe, vê carê jî bi ‘Vegerîn’ re dan albûmê me. Spas û rêz ji mamoste Rezan Koç re.',
    tr: 'Rezan Hocamızla bugüne kadar birçok eser ürettik. Kendi özü, duyarlılığı ve güçlü müzikal diliyle bu kez de ‘Vegerîn’ albümümüze önemli bir katkı sundu. Kendisine gönülden teşekkür ediyorum.',
    en: 'We have made many songs together with Rezan Koç. With his own essence, sensitivity and strong musical language, he has once again made an important contribution to our album ‘Vegerîn’. I thank him from the bottom of my heart.',
    ru: 'С Резаном Кочем мы создали уже много песен. Своей самобытностью, чуткостью и сильным музыкальным языком он и на этот раз внёс важный вклад в наш альбом „Vegerîn“. Сердечно благодарю его.',
  },
}

type ConcertText = {
  title: (city: string, date: string) => string
  description: (city: string, date: string, venue: string) => string
  intro: (city: string, date: string, venue: string, time: string | null) => string
  past: string
  facts: { date: string; time: string; venue: string; address: string; country: string; price: string; tickets: string; reserve: string; lineup: string }
  map: string
  others: string
  from: string
  ticketsAt: (shop: string) => string
}

export const concertPage: Record<Locale, ConcertText> = {
  ku: {
    title: (city, date) => `Konsera Azad Bedran li ${city} – ${date}`,
    description: (city, date, venue) => `Azad Bedran di ${date} de li ${city} derdikeve ser sahneyê: ${venue}. Saet, navnîşan, bilêt û rezervasyon.`,
    intro: (city, date, venue, time) => `Azad Bedran di ${date} de li ${city} konserekê dide${venue ? `, li ${venue}` : ''}.${time ? ` Destpêk / vebûna deriyan: saet ${time}.` : ''} Li jêr hemû agahiyên konserê hene: navnîşan, bilêt an rezervasyon û plakata fermî.`,
    past: 'Ev konser derbas bû. Konserên bê li ser rûpela konseran in.',
    facts: { date: 'Dîrok', time: 'Saet', venue: 'Cih', address: 'Navnîşan', country: 'Welat', price: 'Bihaya bilêtê', tickets: 'Bilêt', reserve: 'Rezervasyon', lineup: 'Hunermendên din' },
    map: 'Li ser nexşeyê veke',
    others: 'Konserên din',
    from: 'ji',
    ticketsAt: (shop) => `Bilêt li ${shop}`,
  },
  tr: {
    title: (city, date) => `Azad Bedran ${city} Konseri – ${date}`,
    description: (city, date, venue) => `Azad Bedran ${date} tarihinde ${city}’da sahnede: ${venue}. Saat, adres, biletler ve rezervasyon.`,
    intro: (city, date, venue, time) => `Azad Bedran ${date} tarihinde ${city}’da konser veriyor${venue ? ` – ${venue}` : ''}.${time ? ` Başlangıç / kapı açılışı: ${time}.` : ''} Aşağıda konserle ilgili tüm bilgiler var: adres, bilet veya rezervasyon ve resmî afiş.`,
    past: 'Bu konser gerçekleşti. Yaklaşan konserler konserler sayfasında.',
    facts: { date: 'Tarih', time: 'Saat', venue: 'Mekân', address: 'Adres', country: 'Ülke', price: 'Bilet fiyatı', tickets: 'Bilet', reserve: 'Rezervasyon', lineup: 'Diğer sanatçılar' },
    map: 'Haritada aç',
    others: 'Diğer konserler',
    from: 'itibaren',
    ticketsAt: (shop) => `${shop}’te bilet`,
  },
  en: {
    title: (city, date) => `Azad Bedran live in ${city} – ${date}`,
    description: (city, date, venue) => `Azad Bedran plays ${city} on ${date}: ${venue}. Time, address, tickets and reservations.`,
    intro: (city, date, venue, time) => `Azad Bedran plays a concert in ${city} on ${date}${venue ? ` at ${venue}` : ''}.${time ? ` Start / doors: ${time}.` : ''} Below you will find everything about the show: address, tickets or reservations and the official poster.`,
    past: 'This concert has taken place. Upcoming shows are on the concerts page.',
    facts: { date: 'Date', time: 'Time', venue: 'Venue', address: 'Address', country: 'Country', price: 'Ticket price', tickets: 'Tickets', reserve: 'Reservations', lineup: 'Also performing' },
    map: 'Open in maps',
    others: 'More concerts',
    from: 'from',
    ticketsAt: (shop) => `Tickets at ${shop}`,
  },
  ru: {
    title: (city, date) => `Концерт Азада Бедрана: ${city}, ${date}`,
    description: (city, date, venue) => `Азад Бедран выступает ${date} – ${city}, ${venue}. Время, адрес, билеты и бронирование.`,
    intro: (city, date, venue, time) => `Азад Бедран даёт концерт ${date} – ${city}${venue ? `, ${venue}` : ''}.${time ? ` Начало / вход: ${time}.` : ''} Ниже – всё о концерте: адрес, билеты или бронирование и официальная афиша.`,
    past: 'Этот концерт уже прошёл. Ближайшие концерты – на странице «Концерты».',
    facts: { date: 'Дата', time: 'Время', venue: 'Площадка', address: 'Адрес', country: 'Страна', price: 'Цена билета', tickets: 'Билеты', reserve: 'Бронирование', lineup: 'Также выступают' },
    map: 'Открыть на карте',
    others: 'Другие концерты',
    from: 'от',
    ticketsAt: (shop) => `Билеты: ${shop}`,
  },
}

export type Faq = { q: string; a: string }

type FaqInput = { next: string | null; concertsUrl: string; albumUrl: string; contactUrl: string }

export const faqTitle: Record<Locale, string> = { ku: 'Pirsên ku gelek tên kirin', tr: 'Sık sorulan sorular', en: 'Frequently asked questions', ru: 'Частые вопросы' }

export function faqs(lang: Locale, i: FaqInput): Faq[] {
  switch (lang) {
    case 'ku':
      return [
        { q: 'Azad Bedran kî ye?', a: 'Azad Bedran stranbêj, stranivîs û sazbendekî kurd e ku navê wî bi Amedê (Diyarbekir) re tê nasîn. Ew di 2ê Sibata 1993an de li Sêwrega Rihayê hatiye dinyayê.' },
        { q: 'Azad Bedran ji ku ye?', a: 'Ew li Sêwregê (Riha) hatiye dinyayê, beşek ji zarokatiya xwe li Tarsûsê derbas kiriye û li Amedê mezin bûye. Di deh saliya xwe de li Navenda Çandê ya Dicle Firatê dest bi perwerdeya saz û deng kir.' },
        { q: 'Albûma nû ya Azad Bedran çi ye?', a: 'Albûma herî nû “Vegerîn” e (2026) bi şeş stranan: Şam Şekire, Ax Welat, Tu Gulaminî, Kes pê Nizane, Vegerîn (Cano) û Gulperîya Zozanan. Ji 22yê Mijdara 2026an ve li ser hemû platforman e.' },
        { q: 'Azad Bedran kîjan albûm derxistine?', a: 'Rêwiyên Şad (2016), Evîna Azad (2023), Paytexta Evînê (2023), Evîna Azad (Live) (2026) û Vegerîn (2026). Bi tevahî zêdetirî 50 berhemên wî li ser platformên dîjîtal hene.' },
        { q: 'Konsera din a Azad Bedran kengî ye?', a: i.next ? `Konsera din: ${i.next}. Hemû dîrok, bilêt û rezervasyon li ser rûpela konseran in.` : 'Niha dîroka nû nehatiye ragihandin. Dîrokên nû li ser rûpela konseran û li Instagramê @azadbedran têne ragihandin.' },
        { q: 'Ez çawa dikarim Azad Bedran ji bo konser an dawetê vexwînim?', a: 'Ji bo konser, dawet, festîval û çapemeniyê bi rêveberê wî Ozan Kızılkar re bi telefon an WhatsApp têkilî daynin: +90 539 545 24 76.' },
        { q: 'Ez dikarim stranên Azad Bedran li ku guhdarî bikim?', a: 'Li Spotify, Apple Music, YouTube Music, Deezer, Amazon Music, TIDAL û Anghamiyê, û klîpên fermî li kanala YouTubeê @Azadbedranoffical.' },
      ]
    case 'tr':
      return [
        { q: 'Azad Bedran kimdir?', a: 'Azad Bedran, adı Amed (Diyarbakır) ile özdeşleşmiş Kürt şarkıcı, söz yazarı ve bağlama sanatçısıdır. 2 Şubat 1993’te Şanlıurfa’nın Siverek ilçesinde doğdu.' },
        { q: 'Azad Bedran nereli?', a: 'Siverek’te (Şanlıurfa) doğdu, çocukluğunun bir kısmını Tarsus’ta geçirdi ve Diyarbakır’da büyüdü. On yaşında Dicle Fırat Kültür Merkezi’nde bağlama ve ses eğitimine başladı.' },
        { q: 'Azad Bedran’ın yeni albümü hangisi?', a: 'En yeni albümü altı şarkılık “Vegerîn” (2026): Şam Şekire, Ax Welat, Tu Gulaminî, Kes pê Nizane, Vegerîn (Cano) ve Gulperîya Zozanan. 22 Kasım 2026’dan beri tüm platformlarda.' },
        { q: 'Azad Bedran’ın albümleri neler?', a: 'Rêwiyên Şad (2016), Evîna Azad (2023), Paytexta Evînê (2023), Evîna Azad (Live) (2026) ve Vegerîn (2026). Dijital platformlarda toplam 50’den fazla yayını var.' },
        { q: 'Azad Bedran’ın bir sonraki konseri ne zaman?', a: i.next ? `Sıradaki konser: ${i.next}. Tüm tarihler, biletler ve rezervasyon konserler sayfasında.` : 'Şu anda yeni bir tarih açıklanmadı. Yeni tarihler konserler sayfasında ve Instagram’da @azadbedran hesabında duyurulur.' },
        { q: 'Azad Bedran’ı konser veya düğün için nasıl davet edebilirim?', a: 'Konser, düğün, festival ve basın talepleri için menajeri Ozan Kızılkar’a telefon veya WhatsApp ile ulaşabilirsiniz: +90 539 545 24 76.' },
        { q: 'Azad Bedran şarkılarını nereden dinleyebilirim?', a: 'Spotify, Apple Music, YouTube Music, Deezer, Amazon Music, TIDAL ve Anghami’de; resmî klipler YouTube kanalı @Azadbedranoffical’da.' },
      ]
    case 'en':
      return [
        { q: 'Who is Azad Bedran?', a: 'Azad Bedran is a Kurdish singer, songwriter and saz player whose name is closely tied to Amed (Diyarbakır). He was born on 2 February 1993 in Siverek, Şanlıurfa.' },
        { q: 'Where is Azad Bedran from?', a: 'He was born in Siverek (Şanlıurfa), spent part of his childhood in Tarsus and grew up in Diyarbakır. At the age of ten he began saz and vocal training at the Dicle Fırat Culture Centre.' },
        { q: 'What is Azad Bedran’s new album?', a: 'His latest album is “Vegerîn” (2026) with six songs: Şam Şekire, Ax Welat, Tu Gulaminî, Kes pê Nizane, Vegerîn (Cano) and Gulperîya Zozanan. It has been on all platforms since 22 November 2026.' },
        { q: 'Which albums has Azad Bedran released?', a: 'Rêwiyên Şad (2016), Evîna Azad (2023), Paytexta Evînê (2023), Evîna Azad (Live) (2026) and Vegerîn (2026), – in total more than 50 releases on the digital platforms.' },
        { q: 'When is Azad Bedran’s next concert?', a: i.next ? `Next show: ${i.next}. All dates, tickets and reservations are on the concerts page.` : 'No new dates have been announced right now. New dates are published on the concerts page and on Instagram at @azadbedran.' },
        { q: 'How can I book Azad Bedran for a concert or wedding?', a: 'For concerts, weddings, festivals and press, contact his manager Ozan Kızılkar by phone or WhatsApp: +90 539 545 24 76.' },
        { q: 'Where can I listen to Azad Bedran?', a: 'On Spotify, Apple Music, YouTube Music, Deezer, Amazon Music, TIDAL and Anghami, with the official music videos on the YouTube channel @Azadbedranoffical.' },
      ]
    case 'ru':
      return [
        { q: 'Кто такой Азад Бедран?', a: 'Азад Бедран – курдский певец, автор песен и исполнитель на сазе, чьё имя тесно связано с Амедом (Диярбакыром). Он родился 2 февраля 1993 года в Сивереке (провинция Шанлыурфа).' },
        { q: 'Откуда Азад Бедран?', a: 'Он родился в Сивереке (Шанлыурфа), часть детства провёл в Тарсусе и вырос в Диярбакыре. В десять лет он начал учиться игре на сазе и вокалу в культурном центре «Дикле Фырат».' },
        { q: 'Какой новый альбом у Азада Бедрана?', a: 'Новейший альбом – «Vegerîn» (2026) из шести песен: Şam Şekire, Ax Welat, Tu Gulaminî, Kes pê Nizane, Vegerîn (Cano) и Gulperîya Zozanan. С 22 ноября 2026 года он доступен на всех платформах.' },
        { q: 'Какие альбомы выпустил Азад Бедран?', a: 'Rêwiyên Şad (2016), Evîna Azad (2023), Paytexta Evînê (2023), Evîna Azad (Live) (2026) и Vegerîn (2026), – всего более 50 релизов на цифровых платформах.' },
        { q: 'Когда следующий концерт Азада Бедрана?', a: i.next ? `Следующий концерт: ${i.next}. Все даты, билеты и бронирование – на странице «Концерты».` : 'Новые даты пока не объявлены. Они появляются на странице «Концерты» и в Instagram @azadbedran.' },
        { q: 'Как пригласить Азада Бедрана на концерт или свадьбу?', a: 'По вопросам концертов, свадеб, фестивалей и прессы обращайтесь к менеджеру Озану Кызылкару по телефону или в WhatsApp: +90 539 545 24 76.' },
        { q: 'Где слушать Азада Бедрана?', a: 'На Spotify, Apple Music, YouTube Music, Deezer, Amazon Music, TIDAL и Anghami; официальные клипы – на YouTube-канале @Azadbedranoffical.' },
      ]
  }
}

// SEO-Titel und -Beschreibung der Biografie (eigene Formulierung je Sprache, so wie danach gesucht wird)
export const bioSeo: Record<Locale, { title: string; description: string }> = {
  ku: { title: 'Azad Bedran kî ye? Jiyan, albûm û rêwîtiya muzîkê', description: 'Jiyana stranbêjê kurd Azad Bedran: ji Sêwregê heta Amedê, Navenda Çandê ya Dicle Firatê, albûm ji Rêwiyên Şad heta Vegerîn, konser û pirsên ku gelek tên kirin.' },
  tr: { title: 'Azad Bedran kimdir? Biyografi, hayatı ve albümleri', description: 'Kürt şarkıcı Azad Bedran’ın biyografisi: Siverek’ten Diyarbakır’a, Dicle Fırat Kültür Merkezi, Rêwiyên Şad’dan Vegerîn’e albümleri ve sık sorulan sorular.' },
  en: { title: 'Azad Bedran Biography – Life, Albums & Career', description: 'Biography of Kurdish singer Azad Bedran: from Siverek to Diyarbakır, the Dicle Fırat Culture Centre, albums from Rêwiyên Şad to Vegerîn, and FAQs.' },
  ru: { title: 'Азад Бедран – биография, альбомы и творческий путь', description: 'Биография курдского певца Азада Бедрана: от Сиверека до Диярбакыра, культурный центр «Дикле Фырат», альбомы от Rêwiyên Şad до Vegerîn, концерты и частые вопросы.' },
}
