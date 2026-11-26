import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { badgeText, ProductCard } from '@/components/ProductCard';
import { relatedProducts } from '@/content/catalog';
import { getProduct, products } from '@/content/products';
import { partners, site } from '@/content/site';
import { BuyBox } from './BuyBox';
import { Gallery } from './Gallery';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}: ${p.contents.slice(0, 3).join(', ').toLowerCase()}. ${p.origin}.`,
    alternates: { canonical: `/produk/${p.slug}` },
    openGraph: { images: [{ url: p.images[0] }] },
  };
}

export default async function ProdukPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const maker = partners.find((m) => m.group === p.maker);
  const related = relatedProducts(p);
  const isHampers = p.type === 'hampers';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: p.images.map((i) => `${site.url}${i}`),
    description: p.about,
    brand: { '@type': 'Brand', name: site.name },
    offers: { '@type': 'Offer', priceCurrency: 'IDR', price: p.price, availability: 'https://schema.org/InStock', url: `${site.url}/produk/${p.slug}` },
  };

  return (
    <>
      <section className="container-page pt-6 pb-20 lg:pt-7 lg:pb-24">
        <Breadcrumb items={[isHampers ? { label: 'Hampers', href: '/belanja/hampers' } : { label: 'Belanja', href: '/belanja' }, { label: p.name }]} className="mb-6 lg:mb-7" />
        <div className="flex flex-wrap items-start gap-x-16 gap-y-9">
          <Gallery images={p.images} name={p.name} badge={badgeText(p)} />
          <BuyBox product={p} />
        </div>
      </section>

      {maker && (
        <section className="bg-soft">
          <div className="mx-auto max-w-[1000px] px-[var(--gutter)] py-18 text-center lg:py-22">
            <p className="eyebrow mb-3.5 text-muted">Kenali pembuatnya</p>
            <h2 className="mb-4.5 font-serif text-2xl leading-snug lg:text-[30px]">
              {maker.group}, {maker.regionLong}
            </h2>
            <p className="mx-auto mb-6 max-w-[640px] text-muted">{maker.about}</p>
            <Link href="/tentang#mitra" className="link-caps">Baca cerita pengrajin</Link>
          </div>
        </section>
      )}

      <section className="container-page py-20 lg:py-24">
        <h2 className="title-caps mb-10 text-center">Cocok dipasangkan</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-7">
          {related.map((r) => (
            <ProductCard key={r.slug} product={r} variant="mini" />
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
