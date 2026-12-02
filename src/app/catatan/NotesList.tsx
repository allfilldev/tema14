'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { notes, noteTags } from '@/content/notes';
import { cn } from '@/lib/utils';

const STEP = 4;

export function NotesList() {
  const [tag, setTag] = useState<string>('Semua');
  const [limit, setLimit] = useState(STEP);
  const [featured, ...rest] = notes;
  const filtered = tag === 'Semua' ? rest : notes.filter((n) => n.tag === tag);
  const showFeatured = tag === 'Semua' || featured.tag === tag;
  const list = tag === 'Semua' ? filtered : filtered.filter((n) => n.slug !== featured.slug);
  const shown = list.slice(0, limit);

  return (
    <>
      <div data-reveal-stagger="" role="group" aria-label="Kategori catatan" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 sm:flex-wrap sm:justify-center">
        {['Semua', ...noteTags].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => {
              setTag(t);
              setLimit(STEP);
            }}
            className={cn('shrink-0 rounded-full border px-4.5 py-2 text-[13px] font-semibold whitespace-nowrap', tag === t ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white hover:border-ink')}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="pt-10 text-left lg:pt-12">
        {showFeatured && (
          <Link href={`/catatan/${featured.slug}`} className="group flex flex-wrap items-center gap-x-12 gap-y-6 border-b border-line pb-12 lg:pb-16">
            <span className="relative aspect-[16/10] min-w-0 flex-[1.4_1_560px] overflow-hidden bg-soft">
              <Image src={featured.image} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            </span>
            <span className="block min-w-0 flex-[1_1_380px]">
              <span className="eyebrow mb-3 block text-muted">
                {featured.tag} · {featured.minutes} menit baca
              </span>
              <span className="mb-4 block font-serif text-[26px] leading-tight lg:text-[34px]">{featured.title}</span>
              <span className="mb-6 block text-muted">{featured.excerpt}</span>
              <span className="link-caps">Baca catatan</span>
            </span>
          </Link>
        )}

        {shown.length > 0 && (
          <div data-reveal-stagger="" className="mt-4 grid gap-x-14 md:grid-cols-2">
            {shown.map((n) => (
              <Link key={n.slug} href={`/catatan/${n.slug}`} className="group grid grid-cols-[96px_minmax(0,1fr)] items-center gap-5 border-b border-line py-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5.5 sm:py-7">
                <span className="relative aspect-square overflow-hidden bg-soft">
                  <Image src={n.image} alt="" fill sizes="120px" className="object-cover" />
                </span>
                <span>
                  <span className="eyebrow mb-1.5 block text-muted">
                    {n.tag} · {n.date}
                  </span>
                  <span className="mb-1.5 block font-serif text-[17px] leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-[19px]">{n.title}</span>
                  <span className="block text-sm text-muted">{n.excerpt}</span>
                </span>
              </Link>
            ))}
          </div>
        )}

        {list.length > limit && (
          <div className="mt-14 text-center">
            <button type="button" onClick={() => setLimit((l) => l + STEP)} className="btn border border-ink hover:bg-ink hover:text-white">
              Muat catatan lainnya
            </button>
          </div>
        )}
      </div>
    </>
  );
}
