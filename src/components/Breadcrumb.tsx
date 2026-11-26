import Link from 'next/link';
import { Fragment } from 'react';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';

export function Breadcrumb({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  const all = [{ label: 'Beranda', href: '/' }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, ...(it.href ? { item: `${site.url}${it.href}` } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className={cn('text-[13px] text-muted', className)}>
      {all.map((it, i) => (
        <Fragment key={it.label}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {it.href && i < all.length - 1 ? (
            <Link href={it.href} className="hover:text-ink">{it.label}</Link>
          ) : (
            <span aria-current="page">{it.label}</span>
          )}
        </Fragment>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
