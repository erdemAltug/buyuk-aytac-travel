import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Subscriber from '@/models/Subscriber';

async function unsubscribe(token: string | null) {
  if (!token) return false;
  await dbConnect();
  const sub = await Subscriber.findOne({ token });
  if (!sub) return false;
  if (sub.status !== 'unsubscribed') {
    sub.status = 'unsubscribed';
    sub.unsubscribedAt = new Date();
    await sub.save();
  }
  return true;
}

// E-postadaki "abonelikten çıkın" bağlantısı
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const ok = await unsubscribe(searchParams.get('token'));
  return NextResponse.redirect(`${origin}/bulten?durum=${ok ? 'ayrildi' : 'gecersiz'}`);
}

// E-posta istemcilerinin tek tıkla abonelikten çıkma isteği (List-Unsubscribe-Post)
export async function POST(request: Request) {
  const ok = await unsubscribe(new URL(request.url).searchParams.get('token'));
  return NextResponse.json({ success: ok }, { status: ok ? 200 : 404 });
}
