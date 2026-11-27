import Link from 'next/link';
import { preload } from 'react-dom';
import { cn } from '@/lib/utils';

const SRC = '/brand/allfilldev-logo.png';

/**
 * Logo All Fill Dev satu warna. Bentuknya diambil dari PNG sebagai mask (.afd-logo-mark di globals.css),
 * warnanya mengikuti token --color-logo di blok @theme, jadi logo bisa disesuaikan dengan warna tema.
 * Di header transparan di atas hero, CSS (.site-header) mengganti warnanya ke --color-logo-light.
 * Atur tinggi dan display lewat className (contoh: inline-flex h-10).
 */
export function Logo({ swap, priority, className, onClick }: { swap?: boolean; priority?: boolean; className?: string; onClick?: () => void }) {
  if (priority) preload(SRC, { as: 'image', fetchPriority: 'high' });
  return (
    <Link href="/" aria-label="Karsa Kriya, ke beranda" onClick={onClick} className={cn('aspect-[480/335] shrink-0 text-logo', swap && 'afd-logo-swap', className)}>
      <span aria-hidden="true" className="afd-logo-mark" />
    </Link>
  );
}
