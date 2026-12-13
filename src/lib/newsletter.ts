/**
 * E-posta bülteni: Resend HTTP API ile gönderim ve e-posta şablonları.
 * Ortam değişkenleri:
 *   RESEND_API_KEY   — https://resend.com API anahtarı (yoksa e-posta gönderilmez, kayıt yine alınır)
 *   NEWSLETTER_FROM  — gönderen, ör. "Büyük Aytaç Travel <bulten@buyukaytactravel.com>" (alan adı Resend'de doğrulanmalı)
 */
import crypto from 'node:crypto';

export const SITE_URL = 'https://www.buyukaytactravel.com';

// İYS ve KVKK için kayıtta saklanan rıza metni. Değiştirirsen eski kayıtlar eski metinle kalır.
export const CONSENT_TEXT =
  'Büyük Aytaç Travel tarafından yeni turlar ve kampanyalar hakkında e-posta ile ticari elektronik ileti gönderilmesine ve bu amaçla e-posta adresimin işlenmesine onay veriyorum. Onayımı dilediğim zaman e-postalardaki bağlantıyla geri alabilirim.';

export function newToken(): string {
  return crypto.randomBytes(24).toString('hex');
}

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.NEWSLETTER_FROM);
}

type Mail = { to: string; subject: string; html: string; unsubscribeUrl?: string };

function toResend(m: Mail) {
  return {
    from: process.env.NEWSLETTER_FROM,
    to: [m.to],
    subject: m.subject,
    html: m.html,
    ...(m.unsubscribeUrl && {
      headers: {
        'List-Unsubscribe': `<${m.unsubscribeUrl}>`,
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      },
    }),
  };
}

/** Tek e-posta. Yapılandırma yoksa false döner (hata fırlatmaz). */
export async function sendMail(m: Mail): Promise<boolean> {
  if (!isEmailConfigured()) {
    console.warn('[newsletter] RESEND_API_KEY / NEWSLETTER_FROM yok, e-posta gönderilmedi:', m.subject);
    return false;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(toResend(m)),
  });
  if (!res.ok) console.error('[newsletter] gönderim hatası', res.status, await res.text());
  return res.ok;
}

/** Toplu gönderim (Resend batch: istek başına en fazla 100) */
export async function sendBatch(mails: Mail[]): Promise<number> {
  if (!isEmailConfigured() || mails.length === 0) return 0;
  let sent = 0;
  for (let i = 0; i < mails.length; i += 100) {
    const chunk = mails.slice(i, i + 100);
    const res = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(chunk.map(toResend)),
    });
    if (res.ok) sent += chunk.length;
    else console.error('[newsletter] toplu gönderim hatası', res.status, await res.text());
  }
  return sent;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function layout(body: string, unsubscribeUrl?: string) {
  return `<!doctype html><html lang="tr"><body style="margin:0;background:#fbf8f3;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fbf8f3;padding:24px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#0f1f4d;padding:20px 24px;color:#ffffff;font-size:18px;font-weight:bold">Büyük Aytaç Travel</td></tr>
<tr><td style="padding:24px">${body}</td></tr>
<tr><td style="padding:16px 24px;background:#f8fafc;color:#64748b;font-size:12px;line-height:1.6">
TÜRSAB 17674 · Çerkezköy / Tekirdağ · 0539 345 95 59<br>
${unsubscribeUrl ? `Bu e-postaları almak istemiyorsanız <a href="${unsubscribeUrl}" style="color:#64748b">abonelikten çıkın</a>.` : ''}
</td></tr></table></td></tr></table></body></html>`;
}

export function confirmEmail(token: string) {
  const url = `${SITE_URL}/api/newsletter/confirm?token=${token}`;
  return {
    subject: 'Aboneliğinizi onaylayın – Büyük Aytaç Travel',
    html: layout(`
<h1 style="margin:0 0 12px;font-size:22px">Son bir adım kaldı</h1>
<p style="margin:0 0 20px;line-height:1.6;color:#334155">Yeni turlarımızdan ilk siz haberdar olun. Aboneliğinizi başlatmak için aşağıdaki butona tıklayın.</p>
<a href="${url}" style="display:inline-block;background:#1d56f0;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px">Aboneliğimi onayla</a>
<p style="margin:20px 0 0;font-size:12px;color:#94a3b8">Bu isteği siz yapmadıysanız e-postayı görmezden gelebilirsiniz; onaylamadığınız sürece size e-posta göndermeyiz.</p>`),
  };
}

export type DigestTour = {
  name: string;
  slug: string;
  image: string;
  price: number;
  dateLabel: string | null;
  duration?: string;
};

export function digestEmail(tours: DigestTour[], unsubscribeUrl: string) {
  const rows = tours
    .map((t) => {
      const url = `${SITE_URL}/tours/${t.slug}?utm_source=bulten&utm_medium=email`;
      const price = t.price > 0 ? `${t.price.toLocaleString('tr-TR')} ₺ / kişi` : 'Fiyat için iletişime geçin';
      return `<tr><td style="padding:0 0 16px"><a href="${url}" style="text-decoration:none;color:#0f172a">
<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px"><tr>
<td width="96" style="padding:10px"><img src="${esc(t.image)}" width="86" alt="" style="display:block;border-radius:8px;width:86px;height:auto"></td>
<td style="padding:10px 12px 10px 0;vertical-align:top">
<div style="font-weight:bold;font-size:15px;line-height:1.35">${esc(t.name)}</div>
<div style="font-size:13px;color:#64748b;margin-top:4px">${esc([t.dateLabel, t.duration].filter(Boolean).join(' · '))}</div>
<div style="font-size:14px;font-weight:bold;color:#1d56f0;margin-top:6px">${price}</div>
</td></tr></table></a></td></tr>`;
    })
    .join('');
  return {
    subject: tours.length === 1 ? `Yeni tur: ${tours[0].name}` : `Bu hafta ${tours.length} yeni tur eklendi`,
    html: layout(
      `
<h1 style="margin:0 0 8px;font-size:22px">Yeni turlarımız</h1>
<p style="margin:0 0 20px;color:#475569;line-height:1.6">Saray, Çerkezköy, Çorlu ve Silivri kalkışlı yeni programlar. Kontenjanlar sınırlı, yerinizi erkenden ayırtın.</p>
<table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
<a href="${SITE_URL}/tours?utm_source=bulten&utm_medium=email" style="display:inline-block;margin-top:8px;color:#1d56f0;font-weight:bold;text-decoration:none">Tüm turları gör →</a>`,
      unsubscribeUrl
    ),
  };
}
