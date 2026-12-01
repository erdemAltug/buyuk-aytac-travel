/**
 * Fiyatı Instagram'da paylaşılmayan turlar: Kumkapı Eğlencesi, Kapadokya 2027, Karadeniz 2027
 * Kullanım: npm run add:tours -- instagram-fiyatsiz-tours
 *
 * price: 0 → sitede "Fiyat için iletişime geçin" gösterilir (bkz. src/lib/tourUi.ts).
 * Fiyat belli olunca buradaki price alanını güncelleyip script'i yeniden çalıştırmak yeterli.
 * Slug'lar Tour modelindeki kayıt kancasının addan ürettiği değerle aynı olmalı.
 */

import { TourType, AccommodationType } from '../../src/models/Tour';

const R2 = 'https://pub-dc66847235b3473b9931fb4d978b5bfe.r2.dev/tours';
const KAPANIS = 'Güncel fiyat, detaylı program ve kalkış saatleri için 0539 345 95 59 / 0532 286 01 59 numaralarından bize ulaşabilirsiniz.';
const SIGORTA = '1618 Nolu Turizm Kanununa Göre Zorunlu Seyahat Sigortası';

const base = {
  price: 0,
  departureCity: 'Çerkezköy',
  tourType: TourType.DOMESTIC,
  isActive: true,
  isFeatured: true,
  isLastMinute: false,
  viewCount: 0,
};

const kumkapi = {
  ...base,
  name: 'Kumkapı Eğlencesi - 19 Aralık 2026',
  slug: 'kumkapi-eglencesi-19-aralik-2026',
  description: `Canlı müzik eşliğinde Kumkapı'da yeni yıl öncesi eğlenceli bir akşam!

İstanbul'un meşhur meyhaneler semti Kumkapı'da canlı müzik eşliğinde akşam yemeği ve eğlence. Menü seçenekleri için bize ulaşabilirsiniz.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır.

${KAPANIS}`,
  image: `${R2}/kumkapi-eglencesi-19-aralik-2026.jpg`,
  duration: '1 Gün (Günübirlik)',
  destination: 'Kumkapı, İstanbul',
  accommodationType: AccommodationType.DAILY,
  startDate: new Date('2026-12-19'),
  endDate: new Date('2026-12-19'),
  includedServices: ['Lüks otobüs ile gidiş-dönüş ulaşım', SIGORTA],
  excludedServices: ['Menü ve içecekler (menü seçenekleri için bize ulaşın)', 'Kişisel harcamalar'],
  program: [
    {
      day: '19 Aralık Cumartesi',
      title: 'Kumkapı – Canlı Müzik Eşliğinde Akşam Yemeği',
      description: 'Saray, Çerkezköy, Çorlu ve Silivri’den hareket. Kumkapı’da canlı müzik eşliğinde akşam yemeği ve eğlence. Dönüş.',
    },
  ],
};

// Kapadokya 2027 — son tarih afişte "13-14 Kasım", açıklamada "12-14 Kasım" yazıyor; diğerleriyle tutarlı olan açıklama kullanıldı.
const KAPADOKYA_TARIHLERI: [string, string, string][] = [
  ['12-14 Şubat 2027', '2027-02-12', '2027-02-14'],
  ['16-18 Nisan 2027', '2027-04-16', '2027-04-18'],
  ['9-11 Temmuz 2027', '2027-07-09', '2027-07-11'],
  ['24-26 Eylül 2027', '2027-09-24', '2027-09-26'],
  ['12-14 Kasım 2027', '2027-11-12', '2027-11-14'],
];

const kapadokya = KAPADOKYA_TARIHLERI.map(([label, start, end]) => ({
  ...base,
  name: `Kapadokya Turu - ${label}`,
  slug: `kapadokya-turu-${label.toLocaleLowerCase('tr-TR').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+/g, '-')}`,
  description: `Tarihin, doğanın ve masalların buluştuğu yer: Kapadokya!

2 gün 1 gece otel konaklamalı Kapadokya turumuzda gezilecek yerler:
• Ihlara Vadisi
• Yeraltı Şehri
• Avanos ve çanak çömlek atölyesi
• Göreme Açık Hava Müzesi
• Paşabağları
• Üç Güzeller
• Güvercinlik Vadisi

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır. Kredi kartına taksit seçenekleri mevcuttur.

${KAPANIS}`,
  image: `${R2}/kapadokya-2027.jpg`,
  duration: '2 Gün 1 Gece',
  destination: 'Kapadokya, Göreme, Paşabağları, Avanos, Ürgüp, Ihlara Vadisi, Yeraltı Şehri',
  accommodationType: AccommodationType.WITH_ACCOMMODATION,
  startDate: new Date(start),
  endDate: new Date(end),
  includedServices: ['Lüks otobüs ile gidiş-dönüş ulaşım', '1 gece otel konaklaması', 'Profesyonel rehberlik hizmeti', SIGORTA],
  excludedServices: ['Balon turu ve ekstra belirtilen tüm organizasyonlar', 'Müze ve ören yeri girişleri', 'Öğle yemekleri', 'Kişisel harcamalar'],
  program: [
    {
      day: label,
      title: 'Göreme – Paşabağları – Avanos – Üç Güzeller – Güvercinlik – Yeraltı Şehri – Ihlara',
      description:
        'Belirlenen noktalardan hareket. Göreme Açık Hava Müzesi, Paşabağları, Avanos ve çanak çömlek atölyesi, Üç Güzeller, Güvercinlik Vadisi, Yeraltı Şehri ve Ihlara Vadisi. 1 gece otel konaklaması. Dönüş. Günlere göre sıralama için bize ulaşın.',
    },
  ],
}));

const KARADENIZ_TARIHLERI: [string, string, string][] = [
  ['27 Haziran - 3 Temmuz 2027', '2027-06-27', '2027-07-03'],
  ['18-24 Temmuz 2027', '2027-07-18', '2027-07-24'],
  ['8-14 Ağustos 2027', '2027-08-08', '2027-08-14'],
  ['22-28 Ağustos 2027', '2027-08-22', '2027-08-28'],
  ['19-25 Eylül 2027', '2027-09-19', '2027-09-25'],
];

const karadeniz = KARADENIZ_TARIHLERI.map(([label, start, end]) => ({
  ...base,
  name: `Karadeniz Turu - ${label}`,
  slug: `karadeniz-turu-${label.toLocaleLowerCase('tr-TR').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\s+-\s+/g, '-').replace(/\s+/g, '-')}`,
  description: `Rotamız Karadeniz, yol arkadaşımız sizler olun!

5 gece 7 gün konaklamalı Karadeniz turumuz, Batum'da konaklama farkıyla. Yeşilin her tonu, yaylalar, dereler ve Karadeniz'in yöresel lezzetleri bu turda.

Turumuz Saray, Çerkezköy, Çorlu ve Silivri kalkışlıdır. Kredi kartına taksit seçenekleri mevcuttur.

${KAPANIS}`,
  image: `${R2}/karadeniz-2027.jpg`,
  duration: '7 Gün 5 Gece',
  destination: 'Karadeniz, Batum',
  accommodationType: AccommodationType.WITH_ACCOMMODATION,
  startDate: new Date(start),
  endDate: new Date(end),
  includedServices: ['Lüks otobüs ile gidiş-dönüş ulaşım', '5 gece otel konaklaması (Batum dahil)', 'Profesyonel rehberlik hizmeti', SIGORTA],
  excludedServices: ['Müze ve ören yeri girişleri', 'Ekstra belirtilen tüm organizasyonlar', 'Kişisel harcamalar'],
  program: [
    {
      day: label,
      title: 'Karadeniz ve Batum',
      description: 'Belirlenen noktalardan hareket. 5 gece konaklamalı Karadeniz turu, Batum’da konaklama. Detaylı günlük program için bize ulaşın.',
    },
  ],
}));

export default [kumkapi, ...kapadokya, ...karadeniz];
