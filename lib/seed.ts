// Startinhalte. Werden in die Neon-Datenbank übernommen (npm run db:setup)
// und dienen als Fallback, solange keine Datenbank verbunden ist.

export type Concert = {
  id: number
  date: string // YYYY-MM-DD (Ortszeit)
  time: string | null // HH:MM, Einlass/Beginn laut Veranstalter
  city: string
  venue: string | null // null = Ort noch nicht bekannt gegeben
  address: string | null
  country: string // ISO-Code
  ticketUrl: string | null
  phone: string | null // Reservierung, falls kein Online-Ticket
  poster: string | null
  soldOut: boolean
}

export type NewsItem = {
  id: number
  date: string
  title: { ku: string; tr: string; en: string; ru: string }
  /** Kürzerer Titel für Suchmaschinen/Teilen, wenn `title` zu lang ist (Google kürzt ab ~60 Zeichen) */
  seoTitle?: { ku: string; tr: string; en: string; ru: string }
  body: { ku: string; tr: string; en: string; ru: string }
  image: string | null
  link: string | null
}

import { vegerin } from './album'

const tour = '/images/poster-kasim-2026.jpg'

// Quellen: Tourplakat „Kasım Konserleri“ und Veranstalterplakat St. Petersburg (von Ferhat, 29.10.2026),
// biletsirasi.com/konser/azad-bedran und izmir.art (abgerufen 28.10.2026)
export const seedConcerts: Concert[] = [
  // Quelle: Instagram-Plakate @azadbedran (von Ferhat, 08.12.2026). Urfa: Tickets laut Plakat bei Bubilet, Passo, Biletix –
  // am 08.12.2026 online noch kein Eintrag gefunden, daher Kontaktnummer statt Ticketlink.
  // Quelle: Tourplakat „Takvimde ki Konserler“ (von Ferhat, 09.12.2026): 17.01.2027 Belgien – Stadt/Ort noch nicht angegeben.
  // city leer = Land wird als Überschrift gezeigt (placeName in lib/i18n.ts).
  { id: 19, date: '2027-01-17', time: null, city: '', venue: null, address: null, country: 'BE', ticketUrl: null, phone: null, poster: '/images/poster-turne-2027.jpg', soldOut: false },
  // Biletix-Eintrag gefunden am 22.12.2026 (Saal: Mehmet Akif İnan Konferans Salonu in der Urfa City AVM, ab 600 ₺, „Satışta“)
  { id: 18, date: '2027-01-16', time: '20:00', city: 'Rîha / Urfa', venue: 'Mehmet Akif İnan Konferans Salonu', address: 'Urfa City AVM, Şanlıurfa', country: 'TR', ticketUrl: 'https://www.biletix.com/etkinlik/6BKR0/TURKIYE/tr/music-azad-bedran-16-01-2027-sanliurfa', phone: '+90 542 634 60 62', poster: '/images/poster-urfa-2027.jpg', soldOut: false },
  // Stadtname laut Ferhat (12.12.2026): „Hildesheim / Hannover“ (Tourplakat nennt Hannover, Ort liegt in Hildesheim).
  { id: 17, date: '2026-12-31', time: '16:00', city: 'Hildesheim / Hannover', venue: 'Acar Event Center – Şeva Sersalê 2027', address: 'Bischofskamp 23B, 31137 Hildesheim', country: 'DE', ticketUrl: null, phone: '+49 172 9884056', poster: '/images/poster-hildesheim-sersal-2027.jpg', soldOut: false },
  { id: 16, date: '2026-12-26', time: '21:00', city: 'Basel', venue: 'Ezgi Türkü Evi', address: 'Auf dem Wolf 4', country: 'CH', ticketUrl: null, phone: '+41 76 252 17 89', poster: '/images/poster-basel-2026.jpg', soldOut: false },

  { id: 11, date: '2026-11-15', time: '19:00', city: 'Sankt Petersburg', venue: 'Skazka Vostoka „1001 ночь“', address: 'Lesnoy prospekt 48', country: 'RU', ticketUrl: null, phone: '+7 981 717-60-62', poster: '/images/poster-st-petersburg-2026.jpg', soldOut: false },
  { id: 12, date: '2026-11-27', time: null, city: 'Paris', venue: null, address: null, country: 'FR', ticketUrl: null, phone: null, poster: tour, soldOut: false },
  { id: 13, date: '2026-11-28', time: null, city: 'Reims', venue: null, address: null, country: 'FR', ticketUrl: null, phone: null, poster: tour, soldOut: false },
  { id: 14, date: '2026-11-29', time: null, city: 'Kiel', venue: null, address: null, country: 'DE', ticketUrl: null, phone: null, poster: tour, soldOut: false },

  // Quelle: Ferhat (Projektchat, 01.11.2026) – Konzert zur Unterstützung von Amedspor; genauer Veranstaltungsort nicht angegeben
  { id: 15, date: '2026-10-31', time: null, city: 'Hildesheim', venue: 'Amedspor', address: null, country: 'DE', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 1, date: '2026-01-10', time: '21:30', city: 'Amed / Diyarbakır', venue: 'Sezai Karakoç Kültür ve Kongre Merkezi', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 8, date: '2025-12-14', time: '20:00', city: 'Köln', venue: 'Sartory Säle', address: 'Friesenstraße 44–48', country: 'DE', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 2, date: '2025-12-06', time: '21:30', city: 'İstanbul', venue: 'Trump Sahne', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 3, date: '2025-11-21', time: '22:00', city: 'Adana', venue: 'Yaşar Kemal Kültür Merkezi', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 4, date: '2025-10-25', time: '22:00', city: 'Bursa', venue: 'BAOB Sahne', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 5, date: '2025-06-20', time: '22:00', city: 'Êlih / Batman', venue: 'Batman İl Kültür Merkezi', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 6, date: '2025-06-18', time: '22:00', city: 'Sêrt / Siirt', venue: 'Av. Tahir Elçi Konferans Salonu', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 9, date: '2025-03-18', time: null, city: 'Colemêrg / Hakkari', venue: 'Newroz 2025', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 10, date: '2025-03-17', time: null, city: 'Erdîş / Erciş (Wan)', venue: 'Newroz 2025', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
  { id: 7, date: '2024-09-26', time: '20:00', city: 'İzmir', venue: 'Nazım Hikmet Kültür Merkezi', address: null, country: 'TR', ticketUrl: null, phone: null, poster: null, soldOut: false },
]

const cover = (path: string) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/1000x1000bb.jpg`

// Nur belegte Ereignisse: Veröffentlichungsdaten laut Apple Music, Konzerte laut Plakat.
export const seedNews: NewsItem[] = [
  {
    // Quelle: offizieller YouTube-Kanal (Feed und Videobeschreibungen, abgerufen 23.11.2026)
    id: 8,
    date: '2026-11-20',
    title: { ku: 'Du stranên nû ji “Vegerîn”: “Vegerîn (Cano)” û “Gulperîya Zozanan”', tr: '“Vegerîn” albümünden iki yeni şarkı: “Vegerîn (Cano)” ve “Gulperîya Zozanan”', en: 'Two new songs from “Vegerîn”: “Vegerîn (Cano)” and “Gulperîya Zozanan”', ru: 'Две новые песни из альбома «Vegerîn»: «Vegerîn (Cano)» и «Gulperîya Zozanan»' },
    seoTitle: { ku: 'Stranên nû: “Vegerîn (Cano)” û “Gulperîya Zozanan”', tr: '“Vegerîn (Cano)” ve “Gulperîya Zozanan” yayında', en: 'New songs: “Vegerîn (Cano)” and “Gulperîya Zozanan”', ru: 'Новые песни: «Vegerîn (Cano)» и «Gulperîya Zozanan»' },
    body: {
      ku: 'Albûma Azad Bedran “Vegerîn” bi du stranên nû berdewam dike. Di 10ê Mijdara 2026an de strana ku navê xwe dide albûmê, “Vegerîn (Cano)”, li YouTubeê derket. Gotin û muzîk ji Mamoste Sedran in, aranje ji Roni Aran e, derhêner Ozan Kızılkar e.\n\nDi 20ê Mijdarê de jî “Gulperîya Zozanan” derket. Gotinên stranê ji Berîvan Zînzal in, muzîka wê ji Azad Bedran bi xwe ye, aranje ji Serkan Tanık e û derhênerê klîbê Gio Matsukatov e.\n\nHemû stranên albûmê yên ku heta niha derketine li ser rûpela muzîkê ne.',
      tr: 'Azad Bedran’ın “Vegerîn” albümü iki yeni şarkıyla devam ediyor. 10 Kasım 2026’da albüme adını veren “Vegerîn (Cano)” YouTube’da yayımlandı. Söz ve müzik Mamoste Sedran’a, aranje Roni Aran’a ait; yönetmen Ozan Kızılkar.\n\n20 Kasım’da ise “Gulperîya Zozanan” yayımlandı. Sözleri Berîvan Zînzal’a, müziği Azad Bedran’ın kendisine, aranjesi Serkan Tanık’a ait; klibin yönetmeni Gio Matsukatov.\n\nAlbümden şimdiye kadar yayımlanan tüm şarkılar müzik sayfasında.',
      en: 'Azad Bedran’s album “Vegerîn” continues with two new songs. On 10 November 2026 the title song, “Vegerîn (Cano)”, was released on YouTube – lyrics and music by Mamoste Sedran, arrangement by Roni Aran, directed by Ozan Kızılkar.\n\nOn 20 November it was followed by “Gulperîya Zozanan”. The lyrics are by Berîvan Zînzal, the music is by Azad Bedran himself, the arrangement is by Serkan Tanık, and the video was directed by Gio Matsukatov.\n\nAll songs from the album released so far are on the music page.',
      ru: 'Альбом Азада Бедрана «Vegerîn» пополнился двумя новыми песнями. 10 ноября 2026 года на YouTube вышла заглавная песня «Vegerîn (Cano)» – слова и музыка Мамосте Седрана, аранжировка Рони Арана, режиссёр Озан Кызылкар.\n\n20 ноября вышла «Gulperîya Zozanan». Слова – Берыван Зинзал, музыка – сам Азад Бедран, аранжировка – Серкан Танык, режиссёр клипа – Гио Мацукатов.\n\nВсе уже вышедшие песни альбома – на странице «Музыка».',
    },
    image: '/images/vegerin/FZFv-2Eh9W8.jpg',
    link: 'https://www.youtube.com/watch?v=FZFv-2Eh9W8',
  },
  {
    // Quellen: YouTube-Video „Kes Pê Nizane“ (offizieller Kanal, 02.11.2026, Beschreibung „Strana 4. ya albûma Vegerîn“)
    // und Instagram-Story von @azadbedran (Texte auf Kurmancî und Türkisch von Azad selbst, übernommen)
    id: 7,
    date: '2026-11-02',
    title: { ku: 'Albûma nû “Vegerîn”: strana 4. “Kes pê Nizane” derket', tr: 'Yeni albüm “Vegerîn”: 4. şarkı “Kes pê Nizane” yayında', en: 'New album “Vegerîn”: track 4, “Kes pê Nizane”, is out', ru: 'Новый альбом «Vegerîn»: вышла 4-я песня «Kes pê Nizane»' },
    seoTitle: { ku: 'Strana 4. ya “Vegerîn”: “Kes pê Nizane” derket', tr: '“Vegerîn” albümünden 4. şarkı: “Kes pê Nizane”', en: '“Vegerîn” track 4: “Kes pê Nizane” is out', ru: '4-я песня альбома «Vegerîn»: «Kes pê Nizane»' },
    body: {
      ku: `Strana çaremîn a albûma nû ya Azad Bedran “Vegerîn” – “Kes pê Nizane” – di 2yê Mijdara 2026an de li YouTubeê derket. Gotin û muzîka stranê ya mamosteyê hunerî û hevalê hêja Rezan Koç e, aranje ya Serkan Tanık e.\n\nAzad dibêje: “Em bi mamoste Rezan re gelek stran çêkirine. Hestê xwe yê xweş û ji xwe, vê carê jî bi ‘Vegerîn’ re dan albûmê me. Spas û rêz ji mamoste Rezan Koç re.”\n\nStranên albûmê yên ku heta niha derketine: ${vegerin.tracks.filter((t) => t.date <= "2026-11-02").map((t) => `${t.n}. “${t.title}”`).join(', ')}. Hemû bi lînkên YouTubeê li ser rûpela muzîkê ne.`,
      tr: `Azad Bedran’ın yeni albümü “Vegerîn”in 4. şarkısı “Kes pê Nizane” 2 Kasım 2026’da YouTube’da yayımlandı. Şarkının söz ve müziği değerli sanatçı Rezan Koç’a, aranjesi Serkan Tanık’a ait.\n\nAzad Bedran: “Rezan Hocamızla bugüne kadar birçok eser ürettik. Kendi özü, duyarlılığı ve güçlü müzikal diliyle bu kez de ‘Vegerîn’ albümümüze önemli bir katkı sundu. Kendisine gönülden teşekkür ediyorum.”\n\nAlbümden şimdiye kadar yayımlanan şarkılar: ${vegerin.tracks.filter((t) => t.date <= "2026-11-02").map((t) => `${t.n}. “${t.title}”`).join(', ')}. Hepsi YouTube linkleriyle müzik sayfasında.`,
      en: `“Kes pê Nizane”, the fourth song from Azad Bedran’s new album “Vegerîn”, was released on YouTube on 2 November 2026. Lyrics and music are by Rezan Koç, arrangement by Serkan Tanık.\n\nAzad Bedran: “We have made many songs together with Rezan Koç. With his own essence, sensitivity and strong musical language, he has once again made an important contribution to our album ‘Vegerîn’. I thank him from the bottom of my heart.”\n\nSongs from the album released so far: ${vegerin.tracks.filter((t) => t.date <= "2026-11-02").map((t) => `${t.n}. “${t.title}”`).join(', ')}. You will find them all with YouTube links on the music page.`,
      ru: `«Kes pê Nizane», четвёртая песня нового альбома Азада Бедрана «Vegerîn», вышла на YouTube 2 ноября 2026 года. Слова и музыка – Резан Коч, аранжировка – Серкан Танык.\n\nАзад Бедран: «С Резаном Кочем мы создали уже много песен. Своей самобытностью, чуткостью и сильным музыкальным языком он и на этот раз внёс важный вклад в наш альбом „Vegerîn“. Сердечно благодарю его».\n\nПесни альбома, которые уже вышли: ${vegerin.tracks.filter((t) => t.date <= "2026-11-02").map((t) => `${t.n}. «${t.title}»`).join(', ')}. Все они со ссылками на YouTube – на странице «Музыка».`,
    },
    image: '/images/vegerin/RAB_GAXsMwQ.jpg',
    link: 'https://www.youtube.com/watch?v=RAB_GAXsMwQ',
  },
  {
    // Quelle: Ferhat (Projektchat, 01.11.2026); Links: offizielle Amedspor-Website amedspor.com.tr
    id: 6,
    date: '2026-10-31',
    title: { ku: 'Azad Bedran li Hildesheimê ji bo Amedsporê derket ser sahneyê', tr: 'Azad Bedran, Hildesheim’da Amedspor için sahnedeydi', en: 'Azad Bedran on stage in Hildesheim for Amedspor', ru: 'Азад Бедран выступил в Хильдесхайме в поддержку «Амедспора»' },
    seoTitle: { ku: 'Azad Bedran li Hildesheimê ji bo Amedsporê derket ser sahneyê', tr: 'Azad Bedran, Hildesheim’da Amedspor için sahnedeydi', en: 'Azad Bedran on stage in Hildesheim for Amedspor', ru: 'Азад Бедран в Хильдесхайме: концерт для «Амедспора»' },
    body: {
      ku: 'Azad Bedran di 31ê Cotmeha 2026an de li Hildesheimê, li nêzî Hannoverê, di konsera piştgiriyê ya ji bo Amedsporê de derket ser sahneyê û bi stranên xwe dilê xwe da tîma Amedê.\n\nPiştgiriya Azad ji Amedsporê re ne nû ye: wî berê bi “Aşk Amedspor” û “Amedspor Geliyor” stran ji tîmê re diyarî kirin. Amedsporê bişopînin û piştgiriya xwe bidin – li ser malpera fermî amedspor.com.tr û li Instagramê @amedskofficial.',
      tr: 'Azad Bedran, 31 Ekim 2026’da Hannover yakınlarındaki Hildesheim’da Amedspor’a destek için düzenlenen konserde sahne aldı ve şarkılarıyla Amed takımına desteğini gösterdi.\n\nAzad’ın Amedspor sevgisi yeni değil: “Aşk Amedspor” ve “Amedspor Geliyor” ile takıma şarkılar armağan etti. Amedspor’u takip edin, desteğinizi esirgemeyin – resmi site amedspor.com.tr ve Instagram’da @amedskofficial.',
      en: 'On 31 October 2026, Azad Bedran performed in Hildesheim, near Hanover, at a concert held in support of Amedspor, showing his backing for the Amed club with his songs.\n\nAzad’s love for Amedspor goes back a long way: he has already dedicated “Aşk Amedspor” and “Amedspor Geliyor” to the club. Follow Amedspor and show your support – on the official website amedspor.com.tr and on Instagram at @amedskofficial.',
      ru: '31 октября 2026 года Азад Бедран выступил в Хильдесхайме под Ганновером на концерте в поддержку клуба «Амедспор» и своими песнями поддержал команду из Амеда.\n\nЛюбовь Азада к «Амедспору» давняя: он уже посвятил клубу песни «Aşk Amedspor» и «Amedspor Geliyor». Следите за «Амедспором» и поддерживайте его – на официальном сайте amedspor.com.tr и в Instagram @amedskofficial.',
    },
    image: '/images/azad-live-stage.jpg',
    link: 'https://www.amedspor.com.tr',
  },
  {
    id: 5,
    date: '2026-10-29',
    title: { ku: 'Konserên Mijdarê: Rûsya, Fransa, Almanya', tr: 'Kasım konserleri: Rusya, Fransa, Almanya', en: 'November concerts: Russia, France, Germany', ru: 'Ноябрьские концерты: Россия, Франция, Германия' },
    body: {
      ku: 'Azad Bedran di Mijdarê de li çar bajaran derdikeve ser sahneyê: 15ê Mijdarê li Sankt Petersburgê, 27ê li Parîsê, 28ê li Reimsê û 29ê li Kielê. Konsera Sankt Petersburgê li Restoran „Skazka Vostoka – 1001 Noç“ (Lesnoy prospekt 48) ye, deriyên salonê saet 19:00an vedibin; ji bo cih rezervekirinê: +7 981 717-60-62 an +7 812 295-31-05. Cih û bilêtên Parîs, Reims û Kielê dê di demeke nêzîk de werin ragihandin.',
      tr: 'Azad Bedran kasımda dört şehirde sahnede: 15 Kasım St. Petersburg, 27 Kasım Paris, 28 Kasım Reims ve 29 Kasım Kiel. St. Petersburg konseri Restoran „Skazka Vostoka – 1001 Noç“ta (Lesnoy prospekt 48); kapılar 19:00’da açılıyor, rezervasyon: +7 981 717-60-62 veya +7 812 295-31-05. Paris, Reims ve Kiel için mekân ve bilet bilgileri yakında duyurulacak.',
      en: 'Azad Bedran plays four cities in November: St. Petersburg on 15 November, Paris on the 27th, Reims on the 28th and Kiel on the 29th. The St. Petersburg show is at Restaurant “Skazka Vostoka – 1001 Nights” (Lesnoy prospekt 48), doors at 7 pm, reservations on +7 981 717-60-62 or +7 812 295-31-05. Venues and tickets for Paris, Reims and Kiel will be announced soon.',
      ru: 'В ноябре Азад Бедран выступит в четырёх городах: 15 ноября в Санкт-Петербурге, 27-го в Париже, 28-го в Реймсе и 29-го в Киле. Концерт в Санкт-Петербурге пройдёт в ресторане «Сказка Востока 1001 Ночь» (Лесной проспект, 48), сбор гостей в 19:00, бронирование столов: +7 981 717-60-62 или +7 812 295-31-05. Площадки и билеты в Париже, Реймсе и Киле будут объявлены в ближайшее время.',
    },
    image: tour,
    link: null,
  },
  {
    id: 1,
    date: '2026-10-08',
    title: { ku: 'Single ya nû: “Ez Dînim”', tr: 'Yeni single: “Ez Dînim”', en: 'New single: “Ez Dînim”', ru: 'Новый сингл «Ez Dînim»' },
    body: {
      ku: 'Strana nû ya Azad Bedran “Ez Dînim” ji 8ê Cotmeha 2026an ve li ser hemû platformên muzîkê ye. Li vir guhdarî bike û platforma xwe hilbijêre.',
      tr: 'Azad Bedran’ın yeni şarkısı “Ez Dînim” 8 Ekim 2026’dan beri tüm dijital platformlarda. Buradan dinleyebilir, platformunu seçebilirsin.',
      en: 'Azad Bedran’s new single “Ez Dînim” has been out on every streaming platform since 8 October 2026. Listen here and pick your platform.',
      ru: 'Новый сингл Азада Бедрана «Ez Dînim» доступен на всех стриминговых платформах с 8 октября 2026 года. Слушайте здесь и выбирайте свою платформу.',
    },
    image: cover('Music221/v4/14/1a/7a/141a7adc-6a72-b5e9-5963-83662ed966a6/artwork.jpg'),
    link: null,
  },
  {
    id: 2,
    date: '2026-09-24',
    title: { ku: 'Bi Suleyman re: “Tu Çîrokek Bê Hempa”', tr: 'Suleyman ile: “Tu Çîrokek Bê Hempa”', en: 'With Suleyman: “Tu Çîrokek Bê Hempa”', ru: 'С Сулейманом: «Tu Çîrokek Bê Hempa»' },
    body: {
      ku: 'Azad Bedran û Suleyman strana hevpar “Tu Çîrokek Bê Hempa” di 24ê Îlona 2026an de weşandin.',
      tr: 'Azad Bedran ve Suleyman’ın birlikte seslendirdiği “Tu Çîrokek Bê Hempa” 24 Eylül 2026’da yayımlandı.',
      en: 'Azad Bedran and Suleyman released their joint single “Tu Çîrokek Bê Hempa” on 24 September 2026.',
      ru: 'Азад Бедран и Сулейман выпустили совместный сингл «Tu Çîrokek Bê Hempa» 24 сентября 2026 года.',
    },
    image: cover('Music221/v4/76/c3/62/76c3628a-f6ff-0843-650f-a132bd0931e6/artwork.jpg'),
    link: null,
  },
  {
    id: 3,
    date: '2026-07-31',
    title: { ku: 'Albûma zindî: “Evîna Azad (Live)”', tr: 'Canlı albüm: “Evîna Azad (Live)”', en: 'Live album: “Evîna Azad (Live)”', ru: 'Концертный альбом «Evîna Azad (Live)»' },
    body: {
      ku: '13 stran, bi enerjiya sahneyê: albûma zindî “Evîna Azad (Live)” di 31ê Tîrmeha 2026an de derket – di nav de “Zindan” jî heye, strana wî ya herî naskirî.',
      tr: 'Sahnenin enerjisiyle 13 şarkı: canlı albüm “Evîna Azad (Live)” 31 Temmuz 2026’da çıktı – aralarında en bilinen şarkısı “Zindan” da var.',
      en: 'Thirteen songs with the energy of the stage: the live album “Evîna Azad (Live)” came out on 31 July 2026, including “Zindan”, his best-known song.',
      ru: 'Тринадцать песен с энергией сцены: концертный альбом «Evîna Azad (Live)» вышел 31 июля 2026 года – в том числе «Zindan», его самая известная песня.',
    },
    image: cover('Music211/v4/33/ed/4c/33ed4cd1-1a2c-babb-770a-113d900bf9a5/cover.jpg'),
    link: null,
  },
  {
    id: 4,
    date: '2026-03-26',
    title: { ku: 'Ji bo Amedsporê: “Amedspor Geliyor”', tr: 'Amedspor için: “Amedspor Geliyor”', en: 'For Amedspor: “Amedspor Geliyor”', ru: 'Для «Амедспора»: «Amedspor Geliyor»' },
    body: {
      ku: 'Piştî “Aşk Amedspor”, Azad Bedran di 26ê Adara 2026an de strana nû “Amedspor Geliyor” ji bo tîma Amedê weşand.',
      tr: '“Aşk Amedspor”un ardından Azad Bedran, 26 Mart 2026’da Amed takımı için yeni şarkısı “Amedspor Geliyor”u yayımladı.',
      en: 'Following “Aşk Amedspor”, Azad Bedran released a new anthem for the Amed club, “Amedspor Geliyor”, on 26 March 2026.',
      ru: 'Вслед за «Aşk Amedspor» Азад Бедран 26 марта 2026 года выпустил новый гимн для клуба из Амеда – «Amedspor Geliyor».',
    },
    image: cover('Music221/v4/23/7f/e5/237fe520-49e6-3dd3-d5dd-abc61512280a/cover.jpg'),
    link: null,
  },
]
