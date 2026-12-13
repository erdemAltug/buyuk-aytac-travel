import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Subscriber from '@/models/Subscriber';
import { requireAdmin } from '@/lib/requireAdmin';

const csvCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const iso = (d?: Date) => (d ? new Date(d).toISOString() : '');

/** Bülten aboneleri. ?format=csv → İYS'ye rıza bildirimi için onaylı abonelerin listesi */
export async function GET(request: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  await dbConnect();
  const format = new URL(request.url).searchParams.get('format');

  if (format === 'csv') {
    const rows = await Subscriber.find({ status: 'active' }).sort({ confirmedAt: 1 }).lean();
    // İYS toplu yükleme şablonuna kopyalanacak alanlar: alıcı, izin türü, kaynak, onay tarihi
    const header = ['email', 'izin_turu', 'kanal', 'kaynak', 'onay_tarihi', 'teyit_tarihi', 'ip', 'ilgi_alanlari'];
    const lines = rows.map((r) =>
      [r.email, 'ONAY', 'EPOSTA', `WEB:${r.source ?? ''}`, iso(r.consentAt), iso(r.confirmedAt), r.consentIp ?? '', r.interests.join('|')]
        .map(csvCell)
        .join(',')
    );
    const csv = '﻿' + [header.join(','), ...lines].join('\r\n');
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="bulten-aboneleri-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  const [subscribers, counts] = await Promise.all([
    Subscriber.find({}).sort({ createdAt: -1 }).limit(500).select('email status interests source createdAt confirmedAt lastDigestAt').lean(),
    Subscriber.aggregate<{ _id: string; n: number }>([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
  ]);

  return NextResponse.json({
    success: true,
    counts: Object.fromEntries(counts.map((c) => [c._id, c.n])),
    subscribers: subscribers.map((s) => ({ ...s, _id: String(s._id) })),
  });
}
