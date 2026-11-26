import { products } from './products';
import { techniques } from './site';
import type { Product, TechniqueId } from './types';

export type Collection = {
  slug: string;
  title: string;
  description: string;
  /** Label breadcrumb. */
  crumb: string;
  match: (p: Product) => boolean;
};

const byTechnique = (id: TechniqueId) => (p: Product) => p.techniques.includes(id);

export const collections: Collection[] = [
  {
    slug: 'semua',
    title: 'Semua produk',
    crumb: 'Belanja',
    description: 'Tenun, keramik, anyaman, dan ukir kayu dari lima kelompok pengrajin. Nama pembuatnya tertulis di setiap label.',
    match: () => true,
  },
  {
    slug: 'favorit',
    title: 'Favorit pelanggan',
    crumb: 'Favorit',
    description: 'Barang yang paling sering dipesan ulang bulan ini, dari set teh sampai tasbih kayu.',
    match: (p) => !!p.favorite,
  },
  {
    slug: 'hampers',
    title: 'Hampers Kriya',
    crumb: 'Hampers',
    description: 'Bingkisan dengan wadah yang tetap dipakai: kain tenun, tas, atau kotak jati. Semua bisa diberi kartu ucapan tulisan tangan.',
    match: (p) => p.type === 'hampers',
  },
  ...techniques.map((t) => ({
    slug: t.id,
    title: t.name,
    crumb: t.name,
    description: `Dibuat oleh pengrajin di ${t.origin}. Karena dikerjakan tangan, tiap barang punya sedikit perbedaan.`,
    match: byTechnique(t.id),
  })),
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);

export const collectionHref = (slug: string) => (slug === 'semua' ? '/belanja' : `/belanja/${slug}`);

export const techniqueCount = (id: TechniqueId) => products.filter(byTechnique(id)).length;

/** Chip filter cepat di toolbar koleksi. */
export const quickFilters: { id: string; label: string; test: (p: Product) => boolean }[] = [
  { id: 'untuk-ibu', label: 'Untuk ibu', test: (p) => p.tags.includes('untuk-ibu') },
  { id: 'untuk-kantor', label: 'Untuk kantor', test: (p) => p.tags.includes('untuk-kantor') },
  { id: 'bawah-300', label: 'Di bawah Rp300rb', test: (p) => p.price < 300_000 },
  { id: 'lebaran', label: 'Lebaran', test: (p) => p.tags.includes('lebaran') },
];

export const priceRanges = [
  { id: '0-150', label: 'Di bawah Rp150.000', min: 0, max: 150_000 },
  { id: '150-300', label: 'Rp150.000 sampai Rp300.000', min: 150_000, max: 300_000 },
  { id: '300-500', label: 'Rp300.000 sampai Rp500.000', min: 300_000, max: 500_000 },
  { id: '500+', label: 'Di atas Rp500.000', min: 500_000, max: Infinity },
];

export const sorts = [
  { id: 'laris', label: 'Paling laris' },
  { id: 'termurah', label: 'Harga terendah' },
  { id: 'termahal', label: 'Harga tertinggi' },
  { id: 'terbaru', label: 'Terbaru' },
] as const;

export type SortId = (typeof sorts)[number]['id'];

export function sortProducts(list: Product[], sort: SortId) {
  const res = [...list];
  if (sort === 'laris') res.sort((a, z) => z.popularity - a.popularity);
  if (sort === 'termurah') res.sort((a, z) => a.price - z.price);
  if (sort === 'termahal') res.sort((a, z) => z.price - a.price);
  if (sort === 'terbaru') res.sort((a, z) => z.addedAt.localeCompare(a.addedAt));
  return res;
}

/** Produk pendamping di halaman detail: sejenis dulu, lalu yang paling laris. */
export function relatedProducts(p: Product, n = 4) {
  const others = products.filter((x) => x.slug !== p.slug);
  const pairs = others.filter((x) => x.type !== p.type || x.techniques.some((t) => p.techniques.includes(t)));
  const pool = [...pairs, ...others.filter((x) => !pairs.includes(x))];
  return sortProducts(pool.slice(0, 8), 'laris').slice(0, n);
}
