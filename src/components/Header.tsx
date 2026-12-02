'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { collectionHref } from '@/content/catalog';
import { getProduct } from '@/content/products';
import { nav, site, techniques, type NavItem } from '@/content/site';
import { cn, WA_CONTACT_URL } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { SearchPanel } from './SearchPanel';
import { Sheet } from './Sheet';

function activeNav(pathname: string): NavItem['id'] | null {
  if (pathname.startsWith('/belanja/favorit')) return 'favorit';
  if (pathname.startsWith('/belanja/hampers')) return 'hampers';
  if (pathname.startsWith('/belanja')) return 'belanja';
  if (pathname.startsWith('/produk/')) return getProduct(pathname.split('/')[2])?.type === 'hampers' ? 'hampers' : 'belanja';
  if (pathname.startsWith('/tentang')) return 'tentang';
  if (pathname.startsWith('/catatan')) return 'catatan';
  return null;
}

export function Header() {
  const pathname = usePathname();
  const { count, ready, setDrawerOpen } = useCart();
  const overHero = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const active = activeNav(pathname);

  useEffect(() => {
    if (!overHero) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overHero]);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const transparent = overHero && !scrolled && !searchOpen;

  return (
    <header data-transparent={transparent} className="site-header sticky top-0 z-40 border-b border-line bg-white text-ink">
      {/* bg-inherit + relative: menutupi latar gelap pencarian yang berada di belakang isi header */}
      <div className="relative bg-inherit">
      <div className="container-page grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center">
          <button type="button" aria-label="Buka menu" onClick={() => setMenuOpen(true)} className="-ml-2.5 inline-flex size-11 items-center justify-center lg:hidden">
            <Icon name="menu" size={22} />
          </button>
          <Logo swap priority className="hidden h-[42px] lg:inline-flex" />
        </div>

        <div className="flex justify-center">
          <Logo swap priority className="inline-flex h-9 lg:hidden" />
          <nav aria-label="Navigasi utama" className="hidden gap-[38px] lg:flex">
          {nav.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              aria-current={active === n.id ? 'page' : undefined}
              className={cn('caps border-b pb-0.5 tracking-[0.18em] transition-colors', active === n.id ? 'border-current' : 'border-transparent hover:border-current')}
            >
              {n.label}
            </Link>
          ))}
          </nav>
        </div>

        <div className="-mr-2.5 flex justify-end gap-0.5">
          <button type="button" aria-label="Cari produk" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)} className="inline-flex size-11 items-center justify-center">
            <Icon name="search" />
          </button>
          <button type="button" aria-label={`Keranjang, ${count} item`} onClick={() => setDrawerOpen(true)} className="relative inline-flex size-11 items-center justify-center">
            <Icon name="bag" />
            {ready && count > 0 && (
              <span key={count} className="cart-bump absolute top-1 right-0.5 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-sun px-1 text-[10px] font-bold text-ink">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
      </div>

      {searchOpen && <SearchPanel onClose={closeSearch} />}

      <Sheet open={menuOpen} onClose={closeMenu} side="left" title="Menu">
        <nav aria-label="Menu mobile" className="px-5 py-4">
          <ul>
            {nav.map((n) => (
              <li key={n.id} className="border-b border-line">
                <Link href={n.href} onClick={closeMenu} aria-current={active === n.id ? 'page' : undefined} className="flex min-h-14 items-center justify-between font-serif text-lg tracking-[0.14em] uppercase">
                  {n.label}
                  <Icon name="right" size={18} className={active === n.id ? '' : 'text-faint'} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-8 mb-2 text-muted">Belanja menurut teknik</p>
          <ul className="grid grid-cols-2 gap-x-4">
            {techniques.map((t) => (
              <li key={t.id}>
                <Link href={collectionHref(t.id)} onClick={closeMenu} className="flex min-h-11 items-center text-[15px]">{t.name}</Link>
              </li>
            ))}
          </ul>
          <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full bg-ink text-white">
            <Icon name="whatsapp" size={18} className="text-sun" /> Chat via WhatsApp
          </a>
          <p className="mt-4 text-sm text-muted">{site.contact.hours}</p>
        </nav>
      </Sheet>
    </header>
  );
}
