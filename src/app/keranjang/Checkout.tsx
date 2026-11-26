'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { QtyInput } from '@/components/QtyInput';
import { rupiah, waLink } from '@/lib/utils';

const field = 'h-12 w-full border border-line-2 bg-white px-3.5 placeholder:text-faint focus:border-ink focus:outline-none';

export function Checkout() {
  const { items, subtotal, ready, setQty, remove } = useCart();
  const [form, setForm] = useState({ nama: '', wa: '', alamat: '', kota: '', catatan: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  if (!ready) return <div className="min-h-[40vh]" />;

  if (!items.length)
    return (
      <div className="py-16 text-center">
        <Icon name="bag" size={44} stroke={1.2} className="mx-auto mb-4 text-faint" />
        <p className="mb-6 text-muted">Keranjangmu masih kosong.</p>
        <Link href="/belanja" className="btn bg-ink text-white hover:bg-black">Mulai belanja</Link>
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = items.map(
      (it, i) => `${i + 1}. ${it.name}${it.option ? ` (${it.option})` : ''} x${it.qty} = ${rupiah(it.price * it.qty)}${it.note ? `\n   Ucapan kartu: "${it.note}"` : ''}`,
    );
    const text = [
      'Halo Karsa Kriya, saya mau pesan:',
      '',
      ...lines,
      '',
      `Subtotal: ${rupiah(subtotal)}`,
      '',
      `Nama: ${form.nama}`,
      `WhatsApp: ${form.wa}`,
      `Alamat: ${form.alamat}, ${form.kota}`,
      ...(form.catatan ? [`Catatan: ${form.catatan}`] : []),
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-wrap gap-x-14 gap-y-12">
      <div className="min-w-0 flex-[999_1_560px]">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((it) => (
            <li key={it.key} className="flex gap-4 py-6 sm:gap-6">
              <Link href={`/produk/${it.slug}`} className="relative size-24 shrink-0 bg-soft sm:size-30">
                <Image src={it.image} alt={it.name} fill sizes="120px" className="object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link href={`/produk/${it.slug}`} className="font-serif text-sm tracking-[0.12em] uppercase hover:underline">{it.name}</Link>
                    {it.option && <p className="text-sm text-muted">{it.option}</p>}
                    {it.note && <p className="mt-1 text-sm">Kartu: “{it.note}”</p>}
                  </div>
                  <button type="button" aria-label={`Hapus ${it.name}`} onClick={() => remove(it.key)} className="-mt-2 -mr-2 inline-flex size-11 shrink-0 items-center justify-center text-muted hover:text-sale">
                    <Icon name="trash" size={18} />
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <QtyInput value={it.qty} min={it.minQty} onChange={(q) => setQty(it.key, q)} small label={it.name} />
                  <span className="font-semibold">{rupiah(it.price * it.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/belanja" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
          <Icon name="left" size={16} /> Lanjut belanja
        </Link>
      </div>

      <form onSubmit={submit} className="min-w-0 flex-[1_1_340px] self-start bg-soft p-6 sm:p-8">
        <h2 className="caps mb-5 tracking-[0.18em]">Data pengiriman</h2>
        <div className="space-y-4">
          <Field id="nama" label="Nama penerima"><input id="nama" required value={form.nama} onChange={set('nama')} className={field} autoComplete="name" /></Field>
          <Field id="wa" label="Nomor WhatsApp"><input id="wa" required type="tel" inputMode="tel" value={form.wa} onChange={set('wa')} placeholder="08xx" className={field} autoComplete="tel" /></Field>
          <Field id="alamat" label="Alamat lengkap"><textarea id="alamat" required rows={3} value={form.alamat} onChange={set('alamat')} className={`${field} h-auto py-3`} autoComplete="street-address" /></Field>
          <Field id="kota" label="Kota"><input id="kota" required value={form.kota} onChange={set('kota')} className={field} autoComplete="address-level2" /></Field>
          <Field id="catatan" label="Catatan (opsional)"><textarea id="catatan" rows={2} value={form.catatan} onChange={set('catatan')} placeholder="Kirim ke beberapa alamat, tanggal kirim, dan lainnya" className={`${field} h-auto py-3`} /></Field>
        </div>
        <dl className="mt-6 space-y-2 border-t border-line-2 pt-5">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold">{rupiah(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Ongkir</dt><dd className="text-muted">Dihitung admin</dd></div>
        </dl>
        <button type="submit" className="btn mt-6 h-13 w-full bg-ink text-white hover:bg-black">
          <Icon name="whatsapp" size={18} className="text-sun" /> Pesan via WhatsApp
        </button>
        <p className="mt-3 text-center text-xs text-muted">Admin akan membalas dengan total, ongkir, dan rekening pembayaran.</p>
      </form>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm">{label}</label>
      {children}
    </div>
  );
}
