'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { Sheet } from '@/components/Sheet';
import { getCollection, priceRanges, quickFilters, sortProducts, sorts, type SortId } from '@/content/catalog';
import { products } from '@/content/products';
import { techniques } from '@/content/site';
import type { TechniqueId } from '@/content/types';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 8;

export function Catalog({ slug }: { slug: string }) {
  const collection = getCollection(slug)!;
  const base = useMemo(() => products.filter(collection.match), [collection]);

  const [chip, setChip] = useState('semua');
  const [sort, setSort] = useState<SortId>('laris');
  const [teknik, setTeknik] = useState<TechniqueId[]>([]);
  const [harga, setHarga] = useState('');
  const [dense, setDense] = useState(true);
  const [page, setPage] = useState(1);
  const [panelOpen, setPanelOpen] = useState(false);
  const gridTop = useRef<HTMLDivElement>(null);

  // Filter awal dari tautan, contoh: /belanja/hampers?filter=untuk-kantor
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get('filter');
    if (f && quickFilters.some((q) => q.id === f)) setChip(f);
  }, []);

  const chips = useMemo(() => [{ id: 'semua', label: 'Semua' }, ...quickFilters.filter((q) => base.some(q.test))], [base]);
  const techOptions = useMemo(() => techniques.map((t) => ({ ...t, count: base.filter((p) => p.techniques.includes(t.id)).length })).filter((t) => t.count > 0), [base]);

  const list = useMemo(() => {
    const q = quickFilters.find((x) => x.id === chip);
    const range = priceRanges.find((r) => r.id === harga);
    const res = base.filter(
      (p) => (!q || q.test(p)) && (!teknik.length || p.techniques.some((t) => teknik.includes(t))) && (!range || (p.price >= range.min && p.price < range.max)),
    );
    return sortProducts(res, sort);
  }, [base, chip, teknik, harga, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const panelCount = teknik.length + (harga ? 1 : 0);
  const anyFilter = chip !== 'semua' || panelCount > 0;

  const resetPage = () => setPage(1);
  const clearAll = () => {
    setChip('semua');
    setTeknik([]);
    setHarga('');
    resetPage();
  };
  const goTo = (n: number) => {
    setPage(n);
    gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="border-y border-line">
        <div className="container-page flex flex-wrap items-center gap-x-4 lg:min-h-15 lg:flex-nowrap">
          <div role="group" aria-label="Tampilan grid" className="-ml-2.5 flex gap-1">
            <button type="button" aria-label="Foto besar" aria-pressed={!dense} onClick={() => setDense(false)} className={cn('inline-flex size-10 items-center justify-center', dense ? 'text-faint hover:text-ink' : 'text-ink')}>
              <Icon name="grid2" size={18} />
            </button>
            <button type="button" aria-label="Foto kecil" aria-pressed={dense} onClick={() => setDense(true)} className={cn('inline-flex size-10 items-center justify-center', dense ? 'text-ink' : 'text-faint hover:text-ink')}>
              <Icon name="grid4" size={18} />
            </button>
          </div>

          <div role="group" aria-label="Filter cepat" className="no-scrollbar order-first -mx-[var(--gutter)] flex w-[calc(100%_+_2*var(--gutter))] gap-2 overflow-x-auto border-b border-line px-[var(--gutter)] py-3 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:flex-wrap lg:justify-center lg:border-0 lg:px-0">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={chip === c.id}
                onClick={() => {
                  setChip(c.id);
                  resetPage();
                }}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-[7px] text-[13px] font-semibold whitespace-nowrap transition-colors',
                  chip === c.id ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white hover:border-ink',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <label className="eyebrow ml-auto flex items-center gap-2 text-ink">
            <span className="hidden sm:inline">Urutkan</span>
            <span className="sr-only sm:hidden">Urutkan</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortId);
                resetPage();
              }}
              className="h-10 cursor-pointer bg-transparent font-sans text-sm tracking-normal normal-case focus:outline-none"
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>

          <button type="button" onClick={() => setPanelOpen(true)} className="eyebrow inline-flex h-14 items-center gap-2 border-l border-line pl-4 text-ink lg:h-15 lg:pl-5">
            <Icon name="filter" size={16} />
            Filter{panelCount > 0 && ` (${panelCount})`}
          </button>
        </div>
      </div>

      <section className="container-page pt-10 pb-16 lg:pt-12 lg:pb-18" aria-label={`Daftar produk ${collection.title}`}>
        <div ref={gridTop} className="mb-7 flex scroll-mt-[calc(var(--header-h)+24px)] flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
          <p aria-live="polite">{list.length} produk</p>
          {anyFilter && (
            <button type="button" onClick={clearAll} className="font-semibold text-ink underline underline-offset-4">
              Hapus filter
            </button>
          )}
        </div>

        {shown.length === 0 ? (
          <div className="py-16 text-center">
            <p className="mb-5 text-muted">Belum ada produk yang cocok dengan filter ini.</p>
            <button type="button" onClick={clearAll} className="btn border border-ink hover:bg-ink hover:text-white">Hapus filter</button>
          </div>
        ) : (
          <div className={cn('grid', dense ? 'grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12' : 'gap-x-7 gap-y-12 sm:grid-cols-2')}>
            {shown.map((p, i) => (
              <ProductCard key={p.slug} product={p} priority={i < 4} sizes={dense ? '(min-width: 1024px) 25vw, 50vw' : '(min-width: 640px) 50vw, 100vw'} />
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav aria-label="Halaman" className="mt-16 flex justify-center gap-1.5">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === current ? 'page' : undefined}
                aria-label={`Halaman ${n}`}
                onClick={() => goTo(n)}
                className={cn('inline-flex size-10 items-center justify-center border-b', n === current ? 'border-ink font-semibold' : 'border-transparent text-muted hover:text-ink')}
              >
                {n}
              </button>
            ))}
            <button type="button" aria-label="Halaman berikutnya" disabled={current === pages} onClick={() => goTo(current + 1)} className="inline-flex size-10 items-center justify-center disabled:text-faint">
              <Icon name="right" size={16} />
            </button>
          </nav>
        )}
      </section>

      <Sheet
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        title="Filter"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setTeknik([]);
                setHarga('');
                resetPage();
              }}
              className="btn flex-1 border border-ink px-4 hover:bg-soft"
            >
              Hapus
            </button>
            <button type="button" onClick={() => setPanelOpen(false)} className="btn flex-[2] bg-ink px-4 text-white hover:bg-black">
              Tampilkan {list.length} produk
            </button>
          </div>
        }
      >
        <div className="px-5 py-6">
          {techOptions.length > 1 && (
            <fieldset className="mb-8">
              <legend className="eyebrow mb-3 text-muted">Teknik</legend>
              {techOptions.map((t) => (
                <label key={t.id} className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={teknik.includes(t.id)}
                    onChange={() => {
                      setTeknik((cur) => (cur.includes(t.id) ? cur.filter((x) => x !== t.id) : [...cur, t.id]));
                      resetPage();
                    }}
                    className="size-[18px] accent-ink"
                  />
                  <span className="flex-1">{t.name}</span>
                  <span className="text-sm text-muted">{t.count}</span>
                </label>
              ))}
            </fieldset>
          )}
          <fieldset>
            <legend className="eyebrow mb-3 text-muted">Harga</legend>
            {[{ id: '', label: 'Semua harga' }, ...priceRanges].map((r) => (
              <label key={r.id || 'semua'} className="flex min-h-11 cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="harga"
                  checked={harga === r.id}
                  onChange={() => {
                    setHarga(r.id);
                    resetPage();
                  }}
                  className="size-[18px] accent-ink"
                />
                {r.label}
              </label>
            ))}
          </fieldset>
        </div>
      </Sheet>
    </>
  );
}
