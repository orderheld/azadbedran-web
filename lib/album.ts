// Neues Album „Vegerîn“ (2026). Erschien Lied für Lied auf YouTube, jetzt vollständig (6 Lieder).
// Quellen: offizieller YouTube-Kanal @Azadbedranoffical (Videobeschreibungen, abgerufen 02.11.2026),
// Instagram-Story von @azadbedran zu „Kes pê Nizane“ (von Ferhat, 02.11.2026).
// Nur „Kes pê Nizane“ ist auf YouTube ausdrücklich als „Strana 4. ya albûma Vegerîn“ beschriftet;
// die Lieder 1–3 sind die drei Videos, die im Wochentakt davor erschienen sind (von Ferhat bestätigt am 02.11.2026).
// 5 „Vegerîn (Cano)“ (Titellied, 10.11.2026) und 6 „Gulperîya Zozanan“ (20.11.2026): nächste Videos der Reihe auf dem
// offiziellen Kanal (YouTube-Feed, abgerufen 23.11.2026); Credits laut Videobeschreibung.
// Seit 22.11.2026 als „Vegerîn – EP“ mit genau diesen 6 Liedern in dieser Reihenfolge bei Apple Music (Album-ID 6839257745,
// iTunes-Lookup 16.12.2026). Am 15.12.2026 kam „Azad Bedran – Vegerin (Full Albüm)“ auf YouTube (8BssI3QGJVU, offizieller Kanal).

import type { Locale } from './i18n'

export type Credit = { role: 'lyrics' | 'music' | 'both' | 'arr'; name: string }
export type AlbumTrack = {
  n: number
  title: string
  slug: string
  date: string
  youtube: string
  credits: Credit[]
  director?: string // Regie des offiziellen Videos (Videobeschreibung)
  ms: number // Länge laut Apple Music / Spotify
  isrc: string // laut Deezer-API (abgerufen 22.12.2026)
  spotify: string // Spotify-Track-ID (Spotify-Albumseite, 22.12.2026)
  apple: string // Apple-Music-Track-ID (iTunes-Lookup, 22.12.2026)
  deezer: string
}

export const vegerin = {
  title: 'Vegerîn',
  year: '2026',
  image: '/images/vegerin/FZFv-2Eh9W8.jpg', // Vorschaubild des offiziellen Videos „Gulperîya Zozanan“
  // Ganzes Album als ein Video auf YouTube (Vorschaubild unter /images/vegerin/<id>.jpg)
  fullAlbum: { youtube: '8BssI3QGJVU', date: '2026-12-15' } as { youtube: string; date: string } | null,
  // Plattform-Links des Albums (Spotify-Albumseite, iTunes-Lookup, Deezer-API, YouTube-Music-Playlist; geprüft 22.12.2026)
  releaseDate: '2026-11-22', // auf allen Plattformen
  upc: '4069977637325',
  links: {
    spotify: 'https://open.spotify.com/album/1nOaxUSLj4PaHxLLZycTZs',
    apple: 'https://music.apple.com/album/veger%C3%AEn-ep/6839257745',
    youtubeMusic: 'https://music.youtube.com/playlist?list=OLAK5uy_lIff7AwHbDD7l3htJ4v6toWS-JrnjEjzA',
    deezer: 'https://www.deezer.com/album/1152948721',
  },
  tracks: [
    { n: 1, title: 'Şam Şekire', slug: 'sam-sekire', date: '2026-10-08', youtube: 'oB18IGVYEvM', credits: [{ role: 'both', name: 'Mustafa Gazi (Seyda)' }, { role: 'arr', name: 'Ömer İçener' }], ms: 171765, isrc: 'DE1QW2686854', spotify: '2bFKjkoX0q9OtMgRJzR3fU', apple: '6839257748', deezer: '4431756491' },
    { n: 2, title: 'Ax Welat', slug: 'ax-welat', date: '2026-10-16', youtube: '3kyIIcoxAKE', credits: [{ role: 'lyrics', name: 'Berîvan Zînzal' }, { role: 'music', name: 'Azad Bedran' }, { role: 'arr', name: 'Azad Yılmaz' }], ms: 257031, isrc: 'DE1QW2686860', spotify: '0p6X4NHKT1Ph5VXHYCtWvl', apple: '6839257750', deezer: '4431756501' },
    { n: 3, title: 'Tu Gulaminî', slug: 'tu-gulamini', date: '2026-10-23', youtube: 'acAZYC43d3g', credits: [{ role: 'both', name: 'Mamoste Sedran' }, { role: 'arr', name: 'Serkan Tanık' }], ms: 169672, isrc: 'DE1QW2688226', spotify: '3zj29755raDbEZoycwISlF', apple: '6839257754', deezer: '4431756511' },
    { n: 4, title: 'Kes pê Nizane', slug: 'kes-pe-nizane', date: '2026-11-02', youtube: 'RAB_GAXsMwQ', credits: [{ role: 'both', name: 'Rezan Koç' }, { role: 'arr', name: 'Serkan Tanık' }], ms: 180011, isrc: 'DE1QW2688227', spotify: '1OIBofeGIhGbHewORXE79d', apple: '6839257757', deezer: '4431756521' },
    { n: 5, title: 'Vegerîn (Cano)', slug: 'vegerin-cano', date: '2026-11-10', youtube: 'IGFWct1t-LI', credits: [{ role: 'both', name: 'Mamoste Sedran' }, { role: 'arr', name: 'Roni Aran' }], director: 'Ozan Kızılkar', ms: 224354, isrc: 'DE1QW2688230', spotify: '7CgtYQTA5JkmgntdZ5QSqv', apple: '6839257760', deezer: '4431756531' },
    { n: 6, title: 'Gulperîya Zozanan', slug: 'gulperiya-zozanan', date: '2026-11-20', youtube: 'FZFv-2Eh9W8', credits: [{ role: 'lyrics', name: 'Berîvan Zînzal' }, { role: 'music', name: 'Azad Bedran' }, { role: 'arr', name: 'Serkan Tanık' }], director: 'Gio Matsukatov', ms: 271111, isrc: 'DE1QW2688229', spotify: '7vFp1vOK31BmsRneq44xXS', apple: '6839257765', deezer: '4431756541' },
  ] as AlbumTrack[],
}

export const latestAlbumTrack = () => vegerin.tracks.reduce((a, b) => (b.date > a.date ? b : a))
export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`
export const albumHref = (lang: Locale) => `/${lang}/music/vegerin`
export const songHref = (lang: Locale, t: AlbumTrack) => `${albumHref(lang)}/${t.slug}`
export const songBySlug = (slug: string) => vegerin.tracks.find((t) => t.slug === slug)
export const songLinks = (t: AlbumTrack) => [
  { id: 'spotify', label: 'Spotify', url: `https://open.spotify.com/track/${t.spotify}` },
  { id: 'apple', label: 'Apple Music', url: `https://music.apple.com/song/${t.apple}` },
  { id: 'youtube', label: 'YouTube', url: youtubeUrl(t.youtube) },
  { id: 'deezer', label: 'Deezer', url: `https://www.deezer.com/track/${t.deezer}` },
]
export const albumLinks = () => [
  { id: 'spotify', label: 'Spotify', url: vegerin.links.spotify },
  { id: 'apple', label: 'Apple Music', url: vegerin.links.apple },
  { id: 'youtube-music', label: 'YouTube Music', url: vegerin.links.youtubeMusic },
  { id: 'deezer', label: 'Deezer', url: vegerin.links.deezer },
]

export const albumText: Record<Locale, {
  kicker: string
  newSingle: string
  lead: (track: string, n: number) => string
  fullLabel: string
  leadFull: (count: number) => string
  tracklist: string
  watchFull: string
  released: string
  track: (n: number) => string
  roles: Record<Credit['role'], string>
  watch: string
  play: string
  details: string
}> = {
  ku: {
    kicker: 'Albûma nû',
    newSingle: 'Strana nû',
    lead: (track, n) => `Albûma nû ya Azad Bedran “Vegerîn” stran bi stran derdikeve. Strana ${n}. “${track}” niha li YouTubeê ye.`,
    fullLabel: 'Albûma temam',
    leadFull: (c) => `Albûma nû ya Azad Bedran “Vegerîn” bi ${c} stranan temam e. Ji 15ê Berfanbara 2026an ve albûma temam bi yek vîdyoyê li YouTubeê ye.`,
    tracklist: 'Stranên albûmê',
    watchFull: 'Albûma temam li YouTubeê',
    released: 'Stranên ku heta niha derketine',
    track: (n) => `Strana ${n}.`,
    roles: { lyrics: 'Gotin', music: 'Muzîk', both: 'Gotin & muzîk', arr: 'Aranje' },
    watch: 'Li YouTubeê temaşe bike',
    play: 'Lê bide',
    details: 'Hemû agahiyên albûmê',
  },
  tr: {
    kicker: 'Yeni albüm',
    newSingle: 'Yeni şarkı',
    lead: (track, n) => `Azad Bedran’ın yeni albümü “Vegerîn” şarkı şarkı yayımlanıyor. Albümün ${n}. şarkısı “${track}” şimdi YouTube’da.`,
    fullLabel: 'Albümün tamamı',
    leadFull: (c) => `Azad Bedran’ın yeni albümü “Vegerîn” ${c} şarkıyla tamamlandı. Albümün tamamı 15 Aralık 2026’dan beri tek video olarak YouTube’da.`,
    tracklist: 'Albümdeki şarkılar',
    watchFull: 'Albümün tamamı YouTube’da',
    released: 'Şimdiye kadar yayımlanan şarkılar',
    track: (n) => `${n}. şarkı`,
    roles: { lyrics: 'Söz', music: 'Müzik', both: 'Söz & müzik', arr: 'Aranje' },
    watch: 'YouTube’da izle',
    play: 'İzle',
    details: 'Albümün tüm detayları',
  },
  en: {
    kicker: 'New album',
    newSingle: 'New song',
    lead: (track, n) => `Azad Bedran’s new album “Vegerîn” is being released song by song. Track ${n}, “${track}”, is out now on YouTube.`,
    fullLabel: 'Full album',
    leadFull: (c) => `Azad Bedran’s new album “Vegerîn” is complete with ${c} songs. Since 15 December 2026 the full album has been on YouTube as a single video.`,
    tracklist: 'Tracklist',
    watchFull: 'Full album on YouTube',
    released: 'Released so far',
    track: (n) => `Track ${n}`,
    roles: { lyrics: 'Lyrics', music: 'Music', both: 'Lyrics & music', arr: 'Arrangement' },
    watch: 'Watch on YouTube',
    play: 'Play',
    details: 'Album details',
  },
  ru: {
    kicker: 'Новый альбом',
    newSingle: 'Новая песня',
    lead: (track, n) => `Новый альбом Азада Бедрана «Vegerîn» выходит песня за песней. ${n}-я песня альбома, «${track}», уже на YouTube.`,
    fullLabel: 'Весь альбом',
    leadFull: (c) => `Новый альбом Азада Бедрана «Vegerîn» вышел полностью – ${c} песен. С 15 декабря 2026 года весь альбом одним видео доступен на YouTube.`,
    tracklist: 'Песни альбома',
    watchFull: 'Весь альбом на YouTube',
    released: 'Уже вышли',
    track: (n) => `Песня ${n}`,
    roles: { lyrics: 'Слова', music: 'Музыка', both: 'Слова и музыка', arr: 'Аранжировка' },
    watch: 'Смотреть на YouTube',
    play: 'Смотреть',
    details: 'Подробнее об альбоме',
  },
}
