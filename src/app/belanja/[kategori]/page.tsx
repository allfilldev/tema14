import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { collectionHref, collections, getCollection } from '@/content/catalog';
import { CollectionView } from '../CollectionView';

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.filter((c) => c.slug !== 'semua').map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  const c = getCollection((await params).kategori);
  if (!c) return {};
  return { title: c.title, description: c.description, alternates: { canonical: collectionHref(c.slug) } };
}

export default async function KategoriPage({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  if (!getCollection(kategori) || kategori === 'semua') notFound();
  return <CollectionView slug={kategori} />;
}
