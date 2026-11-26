import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Logo All Fill Dev. Di header, kedua versi dirender dan CSS (.site-header) memilih versi putih
 * saat header transparan di atas hero. Atur tinggi dan display lewat className (contoh: inline-flex h-10).
 */
export function Logo({ swap, priority, className, onClick }: { swap?: boolean; priority?: boolean; className?: string; onClick?: () => void }) {
  return (
    <Link href="/" aria-label="Karsa Kriya, ke beranda" onClick={onClick} className={cn('shrink-0', className)}>
      <Image src="/brand/allfilldev-logo.png" alt="All Fill Dev" width={480} height={335} priority={priority} className="logo-dark h-full w-auto" />
      {swap && <Image src="/brand/allfilldev-logo-white.png" alt="" width={480} height={335} priority={priority} className="logo-light h-full w-auto" />}
    </Link>
  );
}
