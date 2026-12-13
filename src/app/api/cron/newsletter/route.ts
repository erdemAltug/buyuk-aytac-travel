import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tour from '@/models/Tour';
import Subscriber, { type SubscriberInterest } from '@/models/Subscriber';
import { digestEmail, isEmailConfigured, sendBatch, SITE_URL, type DigestTour } from '@/lib/newsletter';
import { formatDateRange } from '@/lib/tourUi';

const WINDOW_DAYS = 7;

function matchesInterests(tour: { accommodationType?: string; tourType?: string }, interests: SubscriberInterest[]) {
  if (interests.length === 0) return true;
  return interests.some((i) =>
    i === 'daily'
      ? tour.accommodationType === 'daily'
      : i === 'overnight'
        ? tour.accommodationType === 'with_accommodation'
        : tour.tourType === 'international'
  );
}

/**
 * Haftalık "yeni turlar" e-postası (vercel.json → her pazartesi).
 * Son 7 günde eklenen, aktif ve yaklaşan turlar; abonenin ilgi alanına göre süzülür.
 * Yeni tur yoksa e-posta gönderilmez. ?dryRun=1 ile kimseye göndermeden sonucu döner.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });
  }
  const dryRun = new URL(request.url).searchParams.get('dryRun') === '1';

  await dbConnect();
  const now = new Date();
  const since = new Date(now.getTime() - WINDOW_DAYS * 86_400_000);

  const tours = await Tour.find({
    isActive: true,
    createdAt: { $gte: since },
    $or: [{ startDate: { $gte: now } }, { endDate: { $gte: now } }],
  })
    .sort({ startDate: 1 })
    .select('name slug image price discountRate duration startDate endDate accommodationType tourType')
    .lean();

  if (tours.length === 0) {
    return NextResponse.json({ sent: 0, newTours: 0, message: 'Bu hafta yeni tur yok, e-posta gönderilmedi' });
  }

  const subscribers = await Subscriber.find({ status: 'active' }).select('email token interests').lean();

  const mails = subscribers.flatMap((s) => {
    const list = tours.filter((t) => matchesInterests(t, s.interests as SubscriberInterest[]));
    if (list.length === 0) return [];
    const digestTours: DigestTour[] = list.map((t) => ({
      name: t.name,
      slug: t.slug,
      image: t.image,
      price: t.discountRate ? Math.round(t.price * (1 - t.discountRate / 100)) : t.price,
      dateLabel: formatDateRange(t.startDate, t.endDate),
      duration: t.duration,
    }));
    const unsubscribeUrl = `${SITE_URL}/api/newsletter/unsubscribe?token=${s.token}`;
    return [{ to: s.email, unsubscribeUrl, ...digestEmail(digestTours, unsubscribeUrl) }];
  });

  if (dryRun || !isEmailConfigured()) {
    return NextResponse.json({
      dryRun: true,
      emailConfigured: isEmailConfigured(),
      newTours: tours.map((t) => t.slug),
      wouldSend: mails.length,
    });
  }

  const sent = await sendBatch(mails);
  if (sent > 0) {
    await Subscriber.updateMany({ email: { $in: mails.map((m) => m.to) } }, { $set: { lastDigestAt: now } });
  }
  return NextResponse.json({ sent, newTours: tours.length, subscribers: subscribers.length });
}
