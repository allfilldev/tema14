import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Checkout } from './Checkout';

export const metadata: Metadata = {
  title: 'Keranjang',
  robots: { index: false },
};

export default function KeranjangPage() {
  return (
    <section className="container-page pt-8 pb-20 lg:pt-10 lg:pb-24">
      <Breadcrumb items={[{ label: 'Keranjang' }]} className="mb-4" />
      <h1 className="mb-8 font-serif text-[28px] font-normal tracking-[0.18em] uppercase lg:mb-10 lg:text-4xl">Keranjang</h1>
      <Checkout />
    </section>
  );
}
