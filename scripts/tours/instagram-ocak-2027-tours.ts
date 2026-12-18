/**
 * Ocak 2027 günübirlik turları (Instagram @buyukaytactravel afiş ve açıklamalarından, 4-10 Aralık 2026 paylaşımları)
 * Kullanım: npm run add:tours -- instagram-ocak-2027-tours
 *
 * Slug'lar Tour modelindeki kayıt kancasının addan ürettiği değerle aynı olmalı.
 */

import { TourType, AccommodationType } from '../../src/models/Tour';

const R2 = 'https://pub-dc66847235b3473b9931fb4d978b5bfe.r2.dev/tours';
const KAPANIS = 'Detaylı program ve kalkış saatleri için 0539 345 95 59 / 0532 286 01 59 numaralarından bize ulaşabilirsiniz.';
const KALKIS = 'Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.';

const base = {
  departureCity: 'Çerkezköy',
  tourType: TourType.DOMESTIC,
  accommodationType: AccommodationType.DAILY,
  duration: '1 Gün (Günübirlik)',
  isActive: true,
  isFeatured: true,
  isLastMinute: false,
  viewCount: 0,
};

const DAY_INCLUDED = [
  'Lüks otobüs ile gidiş-dönüş ulaşım',
  'Profesyonel rehberlik hizmeti',
  '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası',
];

const uludag = (day: number, image: string) => ({
  ...base,
  name: `Bursa Uludağ Günübirlik Turu - ${day} Ocak 2027`,
  slug: `bursa-uludag-gunubirlik-turu-${day}-ocak-2027`,
  description: `Günübirlik kış turu: Cumalıkızık'ta kahvaltı, Uludağ'da kar!

Güne Cumalıkızık'ta serpme köy kahvaltısıyla başlıyoruz (fiyata dahildir). Ardından Uludağ'da kayak ve kar keyfi için serbest zaman veriyoruz. Bursa'da Tophane ve tarihi Koza Han'ı da ziyaret ediyoruz.

${KALKIS}

${KAPANIS}`,
  image,
  price: 2200,
  destination: 'Bursa, Uludağ, Cumalıkızık, Tophane, Koza Han',
  startDate: new Date(`2027-01-${String(day).padStart(2, '0')}`),
  endDate: new Date(`2027-01-${String(day).padStart(2, '0')}`),
  includedServices: [...DAY_INCLUDED, 'Cumalıkızık’ta serpme köy kahvaltısı'],
  excludedServices: ['Kayak ekipmanı ve teleferik ücretleri', 'Öğle yemeği', 'Kişisel harcamalar'],
  program: [
    {
      day: `${day} Ocak Cumartesi`,
      title: 'Cumalıkızık – Uludağ – Tophane – Koza Han',
      description: 'Hareket. Cumalıkızık’ta serpme köy kahvaltısı (dahil). Uludağ’da kayak ve kar keyfi. Tophane ve Koza Han. Dönüş.',
    },
  ],
});

const tours = [
  uludag(2, `${R2}/bursa-uludag-gunubirlik-2-ocak-2027.jpg`),

  {
    ...base,
    name: 'Abant Gölcük Turu - 9 Ocak 2027',
    slug: 'abant-golcuk-turu-9-ocak-2027',
    description: `Karlar altında Abant ve Gölcük Tabiat Parkı!

Kış manzarasıyla Abant Gölü kıyısında yürüyüş ve fotoğraf molası, ardından Gölcük Tabiat Parkı'nın göl ve orman manzarası. Doğada bir kış günü için ideal günübirlik program.

${KALKIS}

${KAPANIS}`,
    image: `${R2}/abant-golcuk-9-ocak-2027.jpg`,
    price: 1750,
    destination: 'Abant Gölü, Gölcük Tabiat Parkı',
    startDate: new Date('2027-01-09'),
    endDate: new Date('2027-01-09'),
    includedServices: DAY_INCLUDED,
    excludedServices: ['Tabiat parkı giriş ücretleri', 'Tüm yemekler', 'Kişisel harcamalar'],
    program: [
      {
        day: '9 Ocak Cumartesi',
        title: 'Abant Gölü – Gölcük Tabiat Parkı',
        description: 'Sabah erken hareket. Abant Gölü. Gölcük Tabiat Parkı. Dönüş.',
      },
    ],
  },

  {
    ...base,
    name: 'Kartepe Turu - 10 Ocak 2027',
    slug: 'kartepe-turu-10-ocak-2027',
    description: `Kartepe'de karlı bir pazar!

Kartepe'nin kar manzarası, Maşukiye, Cam Teras ve Ormanya Tabiat Parkı tek günde. Kar keyfi, doğa yürüyüşü ve bol fotoğraf molası.

${KALKIS}

${KAPANIS}`,
    image: `${R2}/kartepe-10-ocak-2027.jpg`,
    price: 1400,
    destination: 'Kartepe, Maşukiye, Cam Teras, Ormanya Tabiat Parkı',
    startDate: new Date('2027-01-10'),
    endDate: new Date('2027-01-10'),
    includedServices: DAY_INCLUDED,
    excludedServices: ['Ormanya ve Cam Teras giriş ücretleri', 'Tüm yemekler', 'Kişisel harcamalar'],
    program: [
      {
        day: '10 Ocak Pazar',
        title: 'Kartepe – Maşukiye – Cam Teras – Ormanya',
        description: 'Sabah erken hareket. Kartepe. Maşukiye. Cam Teras. Ormanya Tabiat Parkı. Dönüş.',
      },
    ],
  },

  {
    ...base,
    name: 'Sıra Gecesi Eğlencesi - 16 Ocak 2027',
    slug: 'sira-gecesi-eglencesi-16-ocak-2027',
    description: `Canlı müzik eşliğinde lezzet dolu bir Sıra Gecesi için İstanbul'a gidiyoruz!

Mehmet Çimen ve ekibinin canlı performansıyla geleneksel Sıra Gecesi eğlencesi. Organizasyon İstanbul'da düzenlenmektedir.

Menü:
• Havuç tarator, haydari, şakşuka, atom
• Çoban salata
• Çiğ köfte, içli köfte, fındık lahmacun
• Karışık kebap
• Fırın sütlaç veya fıstıklı kadayıf
• Meşrubat, sınırsız çay ve su

${KALKIS}

${KAPANIS}`,
    image: `${R2}/sira-gecesi-16-ocak-2027.jpg`,
    price: 2600,
    destination: 'İstanbul, Sıra Gecesi',
    startDate: new Date('2027-01-16'),
    endDate: new Date('2027-01-16'),
    includedServices: [
      'Lüks otobüs ile gidiş-dönüş ulaşım',
      'Sıra Gecesi menüsü (meşrubat, sınırsız çay ve su dahil)',
      'Mehmet Çimen ve ekibi canlı performans',
      '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası',
    ],
    excludedServices: ['Menü dışı içecekler', 'Kişisel harcamalar'],
    program: [
      {
        day: '16 Ocak Cumartesi',
        title: 'İstanbul – Sıra Gecesi',
        description: 'Saray, Çerkezköy, Çorlu ve Silivri’den hareket. İstanbul’da canlı müzik eşliğinde Sıra Gecesi ve akşam yemeği. Dönüş.',
      },
    ],
  },

  uludag(23, `${R2}/bursa-uludag-gunubirlik-23-ocak-2027.jpg`),
];

export default tours;
