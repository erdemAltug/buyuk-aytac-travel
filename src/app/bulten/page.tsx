import type { Metadata } from 'next';
import Link from 'next/link';
import NewsletterBox from '@/components/NewsletterBox';

export const metadata: Metadata = {
  title: 'Yeni Tur Bülteni',
  description: 'Büyük Aytaç Travel yeni tur bülteni: yeni turlardan e-postayla ilk siz haberdar olun.',
  robots: { index: false, follow: true },
};

const MESSAGES: Record<string, { title: string; text: string }> = {
  onaylandi: { title: 'Aboneliğiniz onaylandı', text: 'Teşekkürler! Yeni turlar eklendiğinde size e-postayla haber vereceğiz.' },
  ayrildi: { title: 'Abonelikten çıktınız', text: 'Artık size bülten e-postası göndermeyeceğiz. Dilediğiniz zaman yeniden abone olabilirsiniz.' },
  gecersiz: { title: 'Bağlantı geçersiz', text: 'Bu bağlantı geçersiz ya da süresi dolmuş. Aşağıdan yeniden abone olabilirsiniz.' },
};

export default async function BultenPage({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  const { durum } = await searchParams;
  const msg = durum ? MESSAGES[durum] : undefined;

  return (
    <main className="min-h-screen bg-sand-50 px-4 pb-20 pt-32">
      <div className="mx-auto max-w-xl">
        {msg && (
          <div className="mb-8 rounded-3xl bg-white p-6 text-center ring-1 ring-slate-200">
            <h1 className="font-display text-2xl font-bold text-slate-900">{msg.title}</h1>
            <p className="mt-2 text-slate-600">{msg.text}</p>
            <Link href="/tours" className="mt-5 inline-flex h-11 items-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700">
              Turlara göz at
            </Link>
          </div>
        )}
        {durum !== 'onaylandi' && <NewsletterBox source="bulten_page" />}
      </div>
    </main>
  );
}
