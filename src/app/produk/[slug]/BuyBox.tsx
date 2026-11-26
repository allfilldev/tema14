'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { Price } from '@/components/ProductCard';
import { QtyInput } from '@/components/QtyInput';
import { site } from '@/content/site';
import type { Product } from '@/content/types';
import { cn, rupiah, waLink } from '@/lib/utils';

const CARD_MAX = 120;

export function BuyBox({ product: p }: { product: Product }) {
  const { add } = useCart();
  const min = p.minOrder ?? 1;
  const [opt, setOpt] = useState(0);
  const [qty, setQty] = useState(min);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(t);
  }, [added]);

  const choice = p.option?.values[opt];
  const price = choice?.price ?? p.price;
  const compareAt = choice?.price ? undefined : p.compareAt;
  const optionText = p.option && choice ? `${p.option.name}: ${choice.label}` : '';

  const waText = [
    'Halo Karsa Kriya, saya mau pesan:',
    `${p.name}${optionText ? ` (${optionText})` : ''} x${qty} = ${rupiah(price * qty)}`,
    ...(note.trim() ? [`Ucapan kartu: "${note.trim()}"`] : []),
    `${site.url}/produk/${p.slug}`,
  ].join('\n');

  return (
    <div className="min-w-0 flex-[1_1_440px]">
      <p className="mb-2 text-[13px] text-muted">{p.origin}</p>
      <h1 className="font-serif text-2xl leading-snug font-normal tracking-[0.14em] uppercase lg:text-[28px]">{p.name}</h1>
      <Price price={price} compareAt={compareAt} className="mt-3.5 mb-1 text-xl font-bold [&_s]:text-base" />
      <p className="mb-6 text-[13px] text-muted">{p.cardMessage ? 'Sudah termasuk kartu ucapan tulisan tangan.' : 'Dibuat tangan, tiap barang bisa sedikit berbeda.'}</p>

      {p.option && (
        <fieldset className="mb-6">
          <legend className="eyebrow mb-2.5 text-ink">
            {p.option.name}: <span className="font-sans text-sm tracking-normal normal-case">{choice?.label}</span>
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {p.option.values.map((v, i) =>
              p.option!.kind === 'swatch' ? (
                <button
                  key={v.label}
                  type="button"
                  aria-label={v.label}
                  aria-pressed={i === opt}
                  onClick={() => setOpt(i)}
                  className={cn('size-11 rounded-full border-2 bg-white p-[3px]', i === opt ? 'border-ink' : 'border-line hover:border-line-2')}
                >
                  <span className="block size-full rounded-full" style={{ background: v.color }} />
                </button>
              ) : (
                <button
                  key={v.label}
                  type="button"
                  aria-pressed={i === opt}
                  onClick={() => setOpt(i)}
                  className={cn('min-h-11 border px-4 text-sm font-semibold', i === opt ? 'border-ink bg-ink text-white' : 'border-line-2 hover:border-ink')}
                >
                  {v.label}
                  {v.price && <span className="ml-1.5 font-normal opacity-75">{rupiah(v.price)}</span>}
                </button>
              ),
            )}
          </div>
        </fieldset>
      )}

      {p.cardMessage && (
        <div className="mb-6">
          <label htmlFor="kartu" className="eyebrow mb-2 block text-ink">Ucapan di kartu (opsional)</label>
          <textarea
            id="kartu"
            rows={3}
            maxLength={CARD_MAX}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Selamat Idul Fitri, Bu. Mohon maaf lahir dan batin."
            className="w-full resize-y border border-line-2 px-3.5 py-3 text-sm placeholder:text-faint focus:border-ink focus:outline-none"
          />
          <p className="mt-1.5 flex justify-between gap-3 text-xs text-muted">
            <span>Ditulis tangan oleh tim kami.</span>
            <span>
              {note.length}/{CARD_MAX}
            </span>
          </p>
        </div>
      )}

      {p.minOrder && <p className="mb-3 text-sm font-semibold">Minimal pesan {p.minOrder} kotak. Harga per kotak.</p>}

      <div className="mb-3 flex gap-3">
        <QtyInput value={qty} min={min} onChange={setQty} label={p.name} />
        <button
          type="button"
          onClick={() => {
            add({ slug: p.slug, name: p.name, option: optionText, price, image: p.images[0], qty, minQty: min, note: note.trim() });
            setAdded(true);
          }}
          className="btn h-[54px] min-w-0 flex-1 bg-ink px-3 tracking-[0.1em] whitespace-nowrap text-white hover:bg-black sm:px-4 sm:tracking-[0.16em]"
        >
          {added ? (
            <>
              <Icon name="check" size={18} /> Masuk keranjang
            </>
          ) : (
            'Tambah ke keranjang'
          )}
        </button>
      </div>
      <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="btn w-full border border-ink hover:bg-ink hover:text-white">
        <Icon name="whatsapp" size={18} /> Pesan lewat WhatsApp
      </a>

      <ul className="mt-6 mb-7 space-y-1.5 bg-soft px-5 py-4.5 text-sm">
        <li>Dikirim 1 sampai 2 hari kerja setelah pembayaran</li>
        <li>{p.type === 'hampers' ? 'Ongkir ditanggung untuk alamat di Pulau Jawa' : 'Ongkir dihitung saat konfirmasi pesanan'}</li>
        <li>Tukar isi jika ada yang rusak saat diterima</li>
      </ul>

      {[
        { title: p.type === 'hampers' ? 'Isi bingkisan' : 'Isi paket', body: <ul className="list-disc space-y-1 pl-5">{p.contents.map((c) => <li key={c}>{c}</li>)}</ul> },
        { title: 'Tentang bahan', body: <p>{p.about}</p> },
        { title: 'Pengiriman', body: <p>Dikemas dengan kertas daur ulang dan potongan kain, tanpa bubble wrap plastik. Nomor resi dikirim lewat WhatsApp setelah paket diserahkan ke kurir.</p> },
        { title: 'Perawatan', body: <p>{p.care}</p> },
      ].map((a, i) => (
        <details key={a.title} open={i === 0} className="group border-t border-line py-4.5 last:border-b">
          <summary className="caps flex cursor-pointer items-center justify-between tracking-[0.18em]">
            {a.title}
            <Icon name="plus" size={16} className="transition-transform group-open:rotate-45" />
          </summary>
          <div className="mt-3 text-muted">{a.body}</div>
        </details>
      ))}
    </div>
  );
}
