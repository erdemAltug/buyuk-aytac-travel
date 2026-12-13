import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Subscriber, { SUBSCRIBER_INTERESTS, type SubscriberInterest } from '@/models/Subscriber';
import { CONSENT_TEXT, confirmEmail, newToken, sendMail } from '@/lib/newsletter';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Bekleyen kayda onay e-postası en fazla bu sıklıkta yeniden gönderilir
const RESEND_AFTER_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  let body: { email?: string; interests?: string[]; consent?: boolean; source?: string; website?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Geçersiz istek' }, { status: 400 });
  }

  // Bal küpü alanı: insanlar görmez, botlar doldurur
  if (body.website) return NextResponse.json({ success: true });

  const email = String(body.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ success: false, message: 'Geçerli bir e-posta adresi girin.' }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ success: false, message: 'Devam etmek için onay kutusunu işaretleyin.' }, { status: 400 });
  }
  const interests = (Array.isArray(body.interests) ? body.interests : []).filter((i): i is SubscriberInterest =>
    (SUBSCRIBER_INTERESTS as readonly string[]).includes(i)
  );
  const source = String(body.source || '').slice(0, 100) || undefined;
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim();

  await dbConnect();
  let sub = await Subscriber.findOne({ email });

  if (sub?.status === 'active') {
    // Zaten abone: ilgi alanlarını güncelle, tekrar onay isteme
    if (interests.length) {
      sub.interests = interests;
      await sub.save();
    }
    return NextResponse.json({ success: true, status: 'active' });
  }

  const now = new Date();
  if (!sub) {
    sub = new Subscriber({ email, token: newToken() });
  } else if (sub.status === 'pending' && sub.confirmationSentAt && now.getTime() - sub.confirmationSentAt.getTime() < RESEND_AFTER_MS) {
    return NextResponse.json({ success: true, status: 'pending' });
  }

  // Yeni rıza (ilk kayıt ya da ayrıldıktan sonra yeniden kayıt)
  sub.status = 'pending';
  sub.interests = interests;
  sub.source = source;
  sub.consentText = CONSENT_TEXT;
  sub.consentAt = now;
  sub.consentIp = ip;
  sub.unsubscribedAt = undefined;

  const mail = confirmEmail(sub.token);
  const sent = await sendMail({ to: email, ...mail });
  if (sent) sub.confirmationSentAt = now;
  await sub.save();

  return NextResponse.json({ success: true, status: 'pending', emailSent: sent });
}
