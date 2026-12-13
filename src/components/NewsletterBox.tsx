'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { track } from '@/lib/analytics';
import { WhatsAppIcon } from '@/components/tours/TourCard';

const INTERESTS = [
  { key: 'daily', label: 'Günübirlik' },
  { key: 'overnight', label: 'Konaklamalı' },
  { key: 'international', label: 'Yurtdışı' },
] as const;

// WhatsApp kanalı açılınca Vercel'de NEXT_PUBLIC_WHATSAPP_CHANNEL_URL tanımlanır; yoksa bağlantı gösterilmez
const WHATSAPP_CHANNEL_URL = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

type Props = {
  /** card: açık zemin (liste ve tur sayfası); footer: koyu zemin */
  variant?: 'card' | 'footer';
  /** Analitik ve İYS kaydı için kayıt yeri, ör. "listing", "footer", "tour_past" */
  source: string;
  title?: string;
  description?: string;
};

/** "Yeni turları kaçırma": çift onaylı e-posta bülteni + WhatsApp kanalı */
export default function NewsletterBox({
  variant = 'card',
  source,
  title = 'Yeni turları kaçırma',
  description = 'Yeni turlar eklendiğinde haftada en fazla bir e-postayla haber verelim.',
}: Props) {
  const dark = variant === 'footer';
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'pending' | 'active' | 'error'>('idle');
  const [error, setError] = useState('');

  const toggle = (key: string) =>
    setInterests((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!consent) {
      setError('Devam etmek için onay kutusunu işaretleyin.');
      return;
    }
    setState('busy');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, interests, consent, source, website }),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || 'Bir hata oluştu, tekrar deneyin.');
        setState('error');
        return;
      }
      track('newsletter_subscribe', { source, interests, status: data.status });
      setState(data.status === 'active' ? 'active' : 'pending');
    } catch {
      setError('Bağlantı hatası, tekrar deneyin.');
      setState('error');
    }
  };

  const wrap = dark
    ? 'rounded-3xl bg-white/5 p-6 ring-1 ring-white/10'
    : 'rounded-3xl bg-white p-6 ring-1 ring-slate-200 sm:p-8';
  const muted = dark ? 'text-white/60' : 'text-slate-600';

  return (
    <section className={wrap} aria-label={title}>
      <p className={`font-display text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</p>
      <p className={`mt-1 text-sm ${muted}`}>{description}</p>

      {state === 'pending' || state === 'active' ? (
        <div className={`mt-5 rounded-2xl p-4 text-sm ${dark ? 'bg-emerald-500/15 text-emerald-200' : 'bg-emerald-50 text-emerald-800'}`}>
          {state === 'active'
            ? 'Zaten abonesiniz, tercihleriniz güncellendi. Teşekkürler!'
            : 'Neredeyse tamam! E-postanıza gönderdiğimiz bağlantıya tıklayarak aboneliğinizi onaylayın.'}
        </div>
      ) : (
        <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor={`nl-email-${source}`}>E-posta adresiniz</label>
            <input
              id={`nl-email-${source}`}
              type="email"
              required
              autoComplete="email"
              placeholder="E-posta adresiniz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`h-12 min-w-0 flex-1 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-brand-500 ${
                dark ? 'bg-white/10 text-white placeholder:text-white/40 ring-1 ring-white/15' : 'bg-sand-50 text-slate-900 ring-1 ring-slate-200'
              }`}
            />
            <button
              type="submit"
              disabled={state === 'busy'}
              className="h-12 shrink-0 rounded-xl bg-brand-600 px-6 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {state === 'busy' ? 'Gönderiliyor…' : 'Haber ver'}
            </button>
          </div>

          {/* Bal küpü: ekran okuyucu ve kullanıcıdan gizli */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            aria-hidden
          />

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="İlgilendiğim turlar">
            <span className={`text-xs ${muted}`}>İlgilendiğim:</span>
            {INTERESTS.map((i) => {
              const on = interests.includes(i.key);
              return (
                <button
                  key={i.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(i.key)}
                  className={`h-8 rounded-full px-3 text-xs font-semibold transition ${
                    on
                      ? 'bg-brand-600 text-white'
                      : dark
                        ? 'bg-white/10 text-white/80 hover:bg-white/15'
                        : 'bg-sand-50 text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300'
                  }`}
                >
                  {i.label}
                </button>
              );
            })}
          </div>

          <label className={`flex items-start gap-2 text-xs leading-relaxed ${muted}`}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-brand-600"
            />
            <span>
              Yeni turlar ve kampanyalar hakkında e-posta almayı ve e-posta adresimin bu amaçla işlenmesini kabul ediyorum.{' '}
              <Link href="/privacy" className="underline underline-offset-2">Gizlilik Politikası</Link>
            </span>
          </label>

          {error && <p className={`text-sm ${dark ? 'text-rose-300' : 'text-rose-600'}`}>{error}</p>}
        </form>
      )}

      {WHATSAPP_CHANNEL_URL && (
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_channel_click', { source })}
          className={`mt-5 flex items-center gap-2 text-sm font-semibold ${dark ? 'text-emerald-300 hover:text-emerald-200' : 'text-emerald-700 hover:text-emerald-800'}`}
        >
          <WhatsAppIcon className="h-5 w-5" /> Ya da WhatsApp kanalımızı takip edin →
        </a>
      )}
    </section>
  );
}
