/**
 * Aralık 2026 – Şubat 2027 turları (Instagram @buyukaytactravel afiş ve açıklamalarından)
 * Kullanım: npm run add:tours -- instagram-aralik-2026-tours
 *
 * Not: Slug'lar Tour modelindeki kayıt kancasının addan ürettiği değerle aynı olmalı.
 * Fiyatı paylaşılmayan Kumkapı Eğlencesi, Kapadokya 2027 ve Karadeniz 2027 bilerek eklenmedi.
 */

import { TourType, AccommodationType } from '../../src/models/Tour';

const R2 = 'https://pub-dc66847235b3473b9931fb4d978b5bfe.r2.dev/tours';
// Ayrı afişi olmayan turlar için Aralık ayı tur takvimi afişi
const TAKVIM = `${R2}/aralik-2026-tur-takvimi.jpg`;

const DAY_INCLUDED = [
  'Lüks otobüs ile gidiş-dönüş ulaşım',
  'Profesyonel rehberlik hizmeti',
  '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası',
];
const DAY_EXCLUDED = ['Tüm yemekler', 'Müze ve ören yeri girişleri', 'Kişisel harcamalar'];
const KAPANIS = 'Detaylı program ve kalkış saatleri için 0539 345 95 59 / 0532 286 01 59 numaralarından bize ulaşabilirsiniz.';

const base = {
  departureCity: 'Çerkezköy',
  tourType: TourType.DOMESTIC,
  isActive: true,
  isFeatured: true,
  isLastMinute: false,
  viewCount: 0,
};

const yeniYilKoyu = (day: number, konser: string, image: string) => ({
  ...base,
  name: `Yeni Yıl Köyü Turu - ${day} Aralık 2026`,
  slug: `yeni-yil-koyu-turu-${day}-aralik-2026`,
  description: `İstanbul'da yeni yıl köylerinde Noel ruhu sizleri bekliyor!

Galataport'un ışıkları, Ortaköy'ün Boğaz manzarası ve Zorlu Center Yeni Yıl Köyü'nün rengârenk atmosferiyle keyifli bir gün geçiriyoruz.

• Tophane'de buz pateni keyfi
• Atlıkarınca, Jellyfish, Mini Zone ve Game Zone
• Lezzet durakları ve bol bol fotoğraf molası
• Ücretsiz konser: ${konser}

Kişi başı 1.300 TL, 4–12 yaş öğrenci 1.100 TL.
Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
  image,
  duration: '1 Gün (Günübirlik)',
  price: 1300,
  destination: 'Galataport, Ortaköy, Zorlu Center Yeni Yıl Köyü, Tophane',
  accommodationType: AccommodationType.DAILY,
  startDate: new Date(`2026-12-${String(day).padStart(2, '0')}`),
  endDate: new Date(`2026-12-${String(day).padStart(2, '0')}`),
  includedServices: [...DAY_INCLUDED, `Ücretsiz ${konser} konseri`],
  excludedServices: ['Buz pateni ve oyun alanı ücretleri', ...DAY_EXCLUDED],
  program: [
    {
      day: `${day} Aralık Cumartesi`,
      title: 'Galataport – Ortaköy – Zorlu Center Yeni Yıl Köyü',
      description: `Saray, Çerkezköy, Çorlu ve Silivri'den hareket. Galataport ve Tophane'de buz pateni. Ortaköy'de Boğaz manzarası. Zorlu Center Yeni Yıl Köyü ve ${konser} konseri. Dönüş.`,
    },
  ],
});

const noelPazari = (day: number, weekday: string) => ({
  ...base,
  name: `Noel Pazarı Turu - ${day} Aralık 2026`,
  slug: `noel-pazari-turu-${day}-aralik-2026`,
  description: `İstanbul'un yılbaşı pazarlarında ışıklar, süslemeler ve yeni yıl hediyelikleri arasında keyifli bir gün.

Gezimizde Kadıköy, Kuzguncuk ve Vadi İstanbul AVM'deki yeni yıl pazarlarını geziyor, serbest zamanlarda alışveriş ve fotoğraf molası veriyoruz.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
  image: TAKVIM,
  duration: '1 Gün (Günübirlik)',
  price: 1400,
  destination: 'Kadıköy, Kuzguncuk, Vadi İstanbul AVM',
  accommodationType: AccommodationType.DAILY,
  startDate: new Date(`2026-12-${day}`),
  endDate: new Date(`2026-12-${day}`),
  includedServices: DAY_INCLUDED,
  excludedServices: DAY_EXCLUDED,
  program: [
    {
      day: `${day} Aralık ${weekday}`,
      title: 'Kadıköy – Kuzguncuk – Vadi İstanbul',
      description: 'Hareket. Kadıköy ve Kuzguncuk yeni yıl pazarları. Vadi İstanbul AVM. Serbest zaman ve dönüş.',
    },
  ],
});

const tours = [
  yeniYilKoyu(5, 'M Lisa', `${R2}/yeni-yil-koyu-5-aralik-2026.jpg`),
  yeniYilKoyu(19, 'Mirkelam', `${R2}/yeni-yil-koyu-19-aralik-2026.jpg`),

  {
    ...base,
    name: 'Abant Gölcük Turu - 6 Aralık 2026',
    slug: 'abant-golcuk-turu-6-aralik-2026',
    description: `Sonbaharın son renkleri ve göl manzaraları eşliğinde doğa dolu bir pazar!

Abant Gölü kıyısında yürüyüş ve fotoğraf molası, Gölcük Tabiat Parkı'nın orman ve göl manzarası ve Sapanca. Doğada nefes almak isteyenler için ideal bir günübirlik program.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
    image: `${R2}/abant-golcuk-6-aralik-2026.jpg`,
    duration: '1 Gün (Günübirlik)',
    price: 1750,
    destination: 'Abant Gölü, Gölcük Tabiat Parkı, Sapanca',
    accommodationType: AccommodationType.DAILY,
    startDate: new Date('2026-12-06'),
    endDate: new Date('2026-12-06'),
    includedServices: DAY_INCLUDED,
    excludedServices: ['Tabiat parkı giriş ücretleri', ...DAY_EXCLUDED],
    program: [
      {
        day: '6 Aralık Pazar',
        title: 'Abant Gölü – Gölcük Tabiat Parkı – Sapanca',
        description: 'Sabah erken hareket. Abant Gölü. Gölcük Tabiat Parkı. Sapanca. Dönüş.',
      },
    ],
  },

  {
    ...base,
    name: 'Bursa Camiler ve Türbeler Turu - 12 Aralık 2026',
    slug: 'bursa-camiler-ve-turbeler-turu-12-aralik-2026',
    description: `Osmanlı'nın ilk başkenti Bursa'da manevi bir gün.

Bursa'nın tarihi camilerini ve türbelerini rehberimiz eşliğinde ziyaret ediyor, şehrin Osmanlı'nın kuruluş dönemine uzanan tarihini dinliyoruz.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
    image: TAKVIM,
    duration: '1 Gün (Günübirlik)',
    price: 2100,
    destination: 'Bursa, tarihi camiler ve türbeler',
    accommodationType: AccommodationType.DAILY,
    startDate: new Date('2026-12-12'),
    endDate: new Date('2026-12-12'),
    includedServices: DAY_INCLUDED,
    excludedServices: DAY_EXCLUDED,
    program: [
      {
        day: '12 Aralık Cumartesi',
        title: 'Bursa – Camiler ve Türbeler',
        description: 'Sabah erken hareket. Bursa’nın tarihi camileri ve türbeleri. Serbest zaman. Dönüş.',
      },
    ],
  },

  noelPazari(13, 'Pazar'),
  noelPazari(19, 'Cumartesi'),
  noelPazari(27, 'Pazar'),

  {
    ...base,
    name: 'Bursa Uludağ Günübirlik Turu - 27 Aralık 2026',
    slug: 'bursa-uludag-gunubirlik-turu-27-aralik-2026',
    description: `Kar, kayak ve dağ havası: Uludağ'da bir günlük kış kaçamağı.

Bursa'ya ulaştıktan sonra Uludağ'a çıkıyor, karla kaplı pistlerde serbest zaman veriyoruz. Dileyenler kayak yapabilir, dileyenler kar keyfinin ve dağ manzarasının tadını çıkarabilir.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
    image: TAKVIM,
    duration: '1 Gün (Günübirlik)',
    price: 2200,
    destination: 'Bursa, Uludağ',
    accommodationType: AccommodationType.DAILY,
    startDate: new Date('2026-12-27'),
    endDate: new Date('2026-12-27'),
    includedServices: DAY_INCLUDED,
    excludedServices: ['Kayak ekipmanı ve teleferik ücretleri', ...DAY_EXCLUDED],
    program: [
      {
        day: '27 Aralık Pazar',
        title: 'Uludağ',
        description: 'Sabah erken hareket. Uludağ’da kar ve kayak için serbest zaman. Dönüş.',
      },
    ],
  },

  {
    ...base,
    name: 'Bursa Uludağ Turu - 30-31 Ocak 2027',
    slug: 'bursa-uludag-turu-30-31-ocak-2027',
    description: `Termal otelde konaklamalı Bursa – Uludağ kış turu!

Cumalıkızık'ta serpme köy kahvaltısı (fiyata dahil), Uludağ'da kayak keyfi ve Bursa içi kültür turu. Geceyi termal otelde geçiriyoruz.

2 gün 1 gece, termal otel konaklamalı.
Turumuz Vize, Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
    image: `${R2}/bursa-uludag-30-31-ocak-2027.jpg`,
    duration: '2 Gün 1 Gece',
    price: 6500,
    destination: 'Bursa, Uludağ, Cumalıkızık',
    accommodationType: AccommodationType.WITH_ACCOMMODATION,
    startDate: new Date('2027-01-30'),
    endDate: new Date('2027-01-31'),
    includedServices: [
      'Lüks otobüs ile gidiş-dönüş ulaşım',
      'Termal otelde 1 gece konaklama',
      'Cumalıkızık’ta serpme köy kahvaltısı',
      'Profesyonel rehberlik hizmeti',
      '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası',
    ],
    excludedServices: ['Kayak ekipmanı ve teleferik ücretleri', 'Öğle yemekleri', 'Müze ve ören yeri girişleri', 'Kişisel harcamalar'],
    program: [
      {
        day: '30-31 Ocak',
        title: 'Cumalıkızık – Uludağ – Bursa Kültür Turu',
        description: 'Cumalıkızık’ta serpme köy kahvaltısı (dahil). Uludağ’da kayak ve kar keyfi. Termal otelde 1 gece konaklama. Bursa içi kültür turu. Dönüş. Günlere göre sıralama için bize ulaşın.',
      },
    ],
  },

  {
    ...base,
    name: 'Datça Badem Çiçeği Festivali Turu - 5-7 Şubat 2027',
    slug: 'datca-badem-cicegi-festivali-turu-5-7-subat-2027',
    description: `Baharın ilk çiçeği, Datça'nın en güzel hali!

Badem ağaçlarının çiçek açtığı dönemde Datça Badem Çiçeği Festivali'ne gidiyoruz. Gezilecek yerler: Marmaris, Eski Datça, Akyaka, Azmak Çayı, Gökova Körfezi, Bozüyük Köyü, Belen Kahvesi ve Âşıklar Yolu.

2 gün 1 gece konaklamalı.
Turumuz Saray, Çerkezköy, Çorlu ve Tekirdağ kalkışlıdır.

${KAPANIS}`,
    image: `${R2}/datca-badem-cicegi-5-7-subat-2027.jpg`,
    duration: '2 Gün 1 Gece',
    // Afişte "7.250 TL yerine 7.000 TL": liste fiyatı + indirim oranı (7250 × 0,9655 ≈ 7.000)
    price: 7250,
    discountRate: Number(((250 / 7250) * 100).toFixed(2)),
    destination: 'Datça, Eski Datça, Marmaris, Akyaka, Azmak Çayı, Gökova, Bozüyük Köyü',
    accommodationType: AccommodationType.WITH_ACCOMMODATION,
    startDate: new Date('2027-02-05'),
    endDate: new Date('2027-02-07'),
    includedServices: [
      'Lüks otobüs ile gidiş-dönüş ulaşım',
      '1 gece otel konaklaması',
      'Profesyonel rehberlik hizmeti',
      '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası',
    ],
    excludedServices: ['Öğle yemekleri', 'Müze ve ören yeri girişleri', 'Ekstra belirtilen tüm organizasyonlar', 'Kişisel harcamalar'],
    program: [
      {
        day: '5-7 Şubat',
        title: 'Datça Badem Çiçeği Festivali ve Çevre Gezileri',
        description: 'Saray, Çerkezköy, Çorlu ve Tekirdağ’dan hareket. Marmaris, Eski Datça, Bozüyük Köyü, Belen Kahvesi, Âşıklar Yolu, Badem Çiçeği Festivali, Gökova Körfezi, Akyaka ve Azmak Çayı. 1 gece otel konaklaması. Dönüş. Günlere göre sıralama için bize ulaşın.',
      },
    ],
  },
];

export default tours;
