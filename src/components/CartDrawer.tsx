'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback } from 'react';
import { rupiah } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import { QtyInput } from './QtyInput';
import { Sheet } from './Sheet';

export function CartDrawer() {
  const { items, count, subtotal, drawerOpen, setDrawerOpen, setQty, remove } = useCart();
  const close = useCallback(() => setDrawerOpen(false), [setDrawerOpen]);

  return (
    <Sheet
      open={drawerOpen}
      onClose={close}
      title={`Keranjang (${count})`}
      footer={
        items.length > 0 && (
          <>
            <div className="flex items-baseline justify-between">
              <span className="caps">Subtotal</span>
              <span className="text-lg font-bold">{rupiah(subtotal)}</span>
            </div>
            <p className="mt-1 text-[13px] text-muted">Ongkir dihitung saat konfirmasi. Hampers ke Pulau Jawa gratis ongkir.</p>
            <Link href="/keranjang" onClick={close} className="btn mt-4 w-full bg-ink text-white hover:bg-black">
              Lanjut ke checkout
            </Link>
            <button type="button" onClick={close} className="mt-2 min-h-11 w-full text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              Lanjut belanja
            </button>
          </>
        )
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <Icon name="bag" size={40} stroke={1.2} className="text-faint" />
          <p className="text-muted">Keranjangmu masih kosong.</p>
          <Link href="/belanja" onClick={close} className="btn bg-ink text-white hover:bg-black">
            Mulai belanja
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line px-5">
          {items.map((it) => (
            <li key={it.key} className="flex gap-4 py-5">
              <Link href={`/produk/${it.slug}`} onClick={close} className="relative size-20 shrink-0 bg-soft">
                <Image src={it.image} alt={it.name} fill sizes="80px" className="object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                  <Link href={`/produk/${it.slug}`} onClick={close} className="font-serif text-[13px] leading-snug tracking-[0.1em] uppercase hover:underline">
                    {it.name}
                  </Link>
                  <button type="button" aria-label={`Hapus ${it.name}`} onClick={() => remove(it.key)} className="-mt-2.5 -mr-2.5 inline-flex size-10 shrink-0 items-center justify-center text-muted hover:text-sale">
                    <Icon name="trash" size={17} />
                  </button>
                </div>
                {it.option && <p className="text-[13px] text-muted">{it.option}</p>}
                {it.note && <p className="mt-0.5 line-clamp-2 text-[13px] text-muted">Kartu: “{it.note}”</p>}
                <div className="mt-3 flex items-center justify-between gap-3">
                  <QtyInput value={it.qty} min={it.minQty} onChange={(q) => setQty(it.key, q)} small label={it.name} />
                  <span className="font-semibold">{rupiah(it.price * it.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
}
