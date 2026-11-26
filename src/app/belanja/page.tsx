import type { Metadata } from 'next';
import { CollectionView } from './CollectionView';

export const metadata: Metadata = {
  title: 'Belanja Kriya',
  description: 'Tenun ikat, keramik tanah liat, anyaman rotan, ukir kayu, dan hampers kriya buatan tangan pengrajin desa.',
  alternates: { canonical: '/belanja' },
};

export default function BelanjaPage() {
  return <CollectionView slug="semua" />;
}
