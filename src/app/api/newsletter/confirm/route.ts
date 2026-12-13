import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Subscriber from '@/models/Subscriber';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const token = searchParams.get('token');
  if (!token) return NextResponse.redirect(`${origin}/bulten?durum=gecersiz`);

  await dbConnect();
  const sub = await Subscriber.findOne({ token });
  if (!sub) return NextResponse.redirect(`${origin}/bulten?durum=gecersiz`);

  if (sub.status !== 'active') {
    sub.status = 'active';
    sub.confirmedAt = new Date();
    await sub.save();
  }
  return NextResponse.redirect(`${origin}/bulten?durum=onaylandi`);
}
