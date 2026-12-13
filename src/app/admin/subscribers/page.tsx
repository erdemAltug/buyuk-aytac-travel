'use client';

import { useEffect, useState } from 'react';

type Row = {
  _id: string;
  email: string;
  status: 'pending' | 'active' | 'unsubscribed';
  interests: string[];
  source?: string;
  createdAt?: string;
  confirmedAt?: string;
  lastDigestAt?: string;
};

const STATUS: Record<Row['status'], { label: string; cls: string }> = {
  active: { label: 'Onaylı', cls: 'bg-emerald-100 text-emerald-800' },
  pending: { label: 'Onay bekliyor', cls: 'bg-amber-100 text-amber-800' },
  unsubscribed: { label: 'Ayrıldı', cls: 'bg-slate-100 text-slate-600' },
};
const INTEREST: Record<string, string> = { daily: 'Günübirlik', overnight: 'Konaklamalı', international: 'Yurtdışı' };
const date = (d?: string) => (d ? new Date(d).toLocaleDateString('tr-TR') : '—');

export default function AdminSubscribersPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/subscribers')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setRows(data.subscribers);
          setCounts(data.counts);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bülten Aboneleri</h1>
          <p className="mt-1 text-sm text-slate-500">
            {counts.active ?? 0} onaylı · {counts.pending ?? 0} onay bekliyor · {counts.unsubscribed ?? 0} ayrıldı
          </p>
        </div>
        <a
          href="/api/admin/subscribers?format=csv"
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          İYS için CSV indir
        </a>
      </div>

      <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        Onaylı aboneleri e-posta gönderilmeden önce İYS&apos;ye (iys.org.tr) bildirmek gerekir. CSV yalnızca onaylı aboneleri içerir.
      </p>

      {loading ? (
        <p className="text-slate-500">Yükleniyor…</p>
      ) : rows.length === 0 ? (
        <p className="text-slate-500">Henüz abone yok.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">E-posta</th>
                <th className="px-4 py-3 font-semibold">Durum</th>
                <th className="px-4 py-3 font-semibold">İlgi alanı</th>
                <th className="px-4 py-3 font-semibold">Kaynak</th>
                <th className="px-4 py-3 font-semibold">Kayıt</th>
                <th className="px-4 py-3 font-semibold">Onay</th>
                <th className="px-4 py-3 font-semibold">Son bülten</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r._id}>
                  <td className="px-4 py-3 font-medium text-slate-900">{r.email}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS[r.status].cls}`}>{STATUS[r.status].label}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{r.interests.length ? r.interests.map((i) => INTEREST[i] ?? i).join(', ') : 'Hepsi'}</td>
                  <td className="px-4 py-3 text-slate-500">{r.source ?? '—'}</td>
                  <td className="px-4 py-3 text-slate-500">{date(r.createdAt)}</td>
                  <td className="px-4 py-3 text-slate-500">{date(r.confirmedAt)}</td>
                  <td className="px-4 py-3 text-slate-500">{date(r.lastDigestAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
