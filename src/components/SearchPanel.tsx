'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { collectionHref } from '@/content/catalog';
import { products } from '@/content/products';
import { techniques } from '@/content/site';
import { rupiah } from '@/lib/utils';
import { Icon } from './Icon';

const techName = (id: string) => techniques.find((t) => t.id === id)?.name ?? '';

/** Panel pencarian di bawah header. Mencari nama, isi, teknik, dan daerah pembuat. */
export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter((p) => [p.name, p.summary, p.origin, p.maker, ...p.techniques.map(techName)].join(' ').toLowerCase().includes(term))
      .slice(0, 6);
  }, [q]);

  return (
    <>
      <button type="button" aria-label="Tutup pencarian" tabIndex={-1} onClick={onClose} className="fixed inset-0 -z-10 cursor-default bg-black/30" />
      <div role="search" className="absolute inset-x-0 top-full border-b border-line bg-white text-ink">
        <div className="container-page py-6 lg:py-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (results[0]) {
                router.push(`/produk/${results[0].slug}`);
                onClose();
              }
            }}
            className="flex items-center gap-3 border-b border-ink pb-3"
          >
            <Icon name="search" size={22} />
            <label htmlFor="cari" className="sr-only">Cari produk</label>
            <input
              ref={input}
              id="cari"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari tenun, keramik, hampers, atau daerah"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent font-serif text-lg placeholder:text-faint focus:outline-none lg:text-2xl"
            />
            <button type="button" onClick={onClose} className="caps text-muted hover:text-ink">Tutup</button>
          </form>

          {!q.trim() ? (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 text-muted">Sering dicari:</span>
              {[{ label: 'Hampers', href: '/belanja/hampers' }, ...techniques.map((t) => ({ label: t.name, href: collectionHref(t.id) }))].map((l) => (
                <Link key={l.href} href={l.href} onClick={onClose} className="rounded-full border border-line-2 px-3.5 py-1.5 font-semibold hover:border-ink">
                  {l.label}
                </Link>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className="mt-6 text-muted">Tidak ada produk untuk “{q}”. Coba kata lain, misalnya “tenun” atau “teh”.</p>
          ) : (
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/produk/${p.slug}`} onClick={onClose} className="flex items-center gap-4 border-b border-line py-3 hover:bg-soft">
                    <span className="relative size-16 shrink-0 bg-soft">
                      <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-[13px] tracking-[0.1em] uppercase">{p.name}</span>
                      <span className="text-sm text-muted">{rupiah(p.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
