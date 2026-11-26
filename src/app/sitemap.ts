import type { MetadataRoute } from 'next';
import { collectionHref, collections } from '@/content/catalog';
import { notes } from '@/content/notes';
import { products } from '@/content/products';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/tentang', '/catatan', '/bantuan', ...collections.map((c) => collectionHref(c.slug))];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${site.url}/produk/${p.slug}`, priority: 0.7 })),
    ...notes.map((n) => ({ url: `${site.url}/catatan/${n.slug}`, priority: 0.5 })),
  ];
}
