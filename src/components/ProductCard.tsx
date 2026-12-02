import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/content/types';
import { cn, rupiah, savePct } from '@/lib/utils';

export function badgeText(p: Product) {
  const pct = savePct(p.price, p.compareAt);
  return p.badge ?? (pct ? `Hemat ${pct}%` : undefined);
}

export function Price({ price, compareAt, className }: { price: number; compareAt?: number; className?: string }) {
  return (
    <p className={cn('font-semibold', className)}>
      <span className={compareAt ? 'text-sale' : undefined}>{rupiah(price)}</span>
      {compareAt && (
        <>
          {' '}
          <s className="font-normal text-faint">
            <span className="sr-only">harga sebelumnya </span>
            {rupiah(compareAt)}
          </s>
        </>
      )}
    </p>
  );
}

export function Badge({ children, large }: { children: React.ReactNode; large?: boolean }) {
  return (
    <span className={cn('pc-tag caps absolute bg-sale text-[11px] tracking-[0.12em] text-white', large ? 'top-4 left-4 px-2.5 py-1.5' : 'top-3 left-3 px-2 py-1')}>
      {children}
    </span>
  );
}

/**
 * Kartu produk.
 * - `favorit`: rasio 4:5, rata kiri, baris "Buatan ..." (beranda)
 * - `katalog`: rasio 1:1, rata tengah, isi singkat dan keterangan varian (halaman koleksi)
 * - `mini`: rasio 1:1, rata tengah, nama dan harga saja (produk pasangan)
 */
export function ProductCard({ product: p, variant = 'katalog', sizes, priority }: { product: Product; variant?: 'favorit' | 'katalog' | 'mini'; sizes?: string; priority?: boolean }) {
  const badge = variant !== 'mini' ? badgeText(p) : undefined;
  const center = variant !== 'favorit';
  return (
    <Link href={`/produk/${p.slug}`} className={cn('pc group block', center && 'text-center')}>
      <div className={cn('pc-shine relative overflow-hidden bg-soft', variant === 'favorit' ? 'aspect-[4/5]' : 'aspect-square')}>
        <Image
          src={p.images[0]}
          alt={p.name}
          fill
          priority={priority}
          sizes={sizes ?? '(min-width: 1024px) 25vw, 50vw'}
          className="pc-img object-cover"
        />
        {badge && <Badge>{badge}</Badge>}
        {variant !== 'mini' && (
          <span aria-hidden="true" className="pc-cta caps absolute inset-x-3 bottom-3 bg-white/95 py-2.5 text-center text-[11px] tracking-[0.16em] text-ink">
            Lihat detail
          </span>
        )}
      </div>
      {variant === 'favorit' && <p className="mt-4 mb-1 text-xs tracking-[0.08em] text-muted">Buatan {p.makerShort}</p>}
      {variant === 'katalog' && <p className="mt-4 mb-1 text-xs text-muted">{p.summary}</p>}
      <h3 className={cn('font-serif text-[13px] leading-relaxed tracking-[0.12em] uppercase group-hover:underline group-hover:underline-offset-4', variant === 'mini' && 'mt-4')}>
        {p.name}
      </h3>
      <Price price={p.price} compareAt={variant === 'mini' ? undefined : p.compareAt} className="mt-1.5 text-sm" />
      {variant === 'katalog' && <p className="mt-1 text-xs text-muted">{p.variantNote}</p>}
    </Link>
  );
}
