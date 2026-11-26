import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { getNote, notes } from '@/content/notes';
import { site } from '@/content/site';
import { cn } from '@/lib/utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = getNote((await params).slug);
  if (!n) return {};
  return { title: n.title, description: n.excerpt, alternates: { canonical: `/catatan/${n.slug}` }, openGraph: { type: 'article', images: [{ url: n.image }] } };
}

export default async function CatatanDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const n = getNote((await params).slug);
  if (!n) notFound();
  const others = notes.filter((x) => x.slug !== n.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: n.title,
    image: `${site.url}${n.image}`,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <article className="pt-8 pb-20 lg:pt-10 lg:pb-24">
        <header className="mx-auto max-w-[760px] px-[var(--gutter)] text-center">
          <Breadcrumb items={[{ label: 'Catatan', href: '/catatan' }, { label: n.title }]} className="mb-8" />
          <p className="eyebrow mb-3.5 text-muted">
            {n.tag} · {n.date} · {n.minutes} menit baca
          </p>
          <h1 className="font-serif text-[28px] leading-tight font-normal lg:text-[40px]">{n.title}</h1>
        </header>
        <div className={cn('relative mx-auto mt-10 overflow-hidden bg-soft lg:mt-12', n.wide ? 'aspect-[16/10] max-w-[1100px]' : 'aspect-square w-[calc(100%-2*var(--gutter))] max-w-[560px]')}>
          <Image src={n.image} alt="" fill priority sizes={n.wide ? '(min-width: 1100px) 1100px, 100vw' : '560px'} className="object-cover" />
        </div>
        <div className="mx-auto mt-12 max-w-[680px] px-[var(--gutter)] text-[17px] leading-[1.75]">
          {n.body.map((b, i) => (
            <div key={i} className="mb-6">
              {b.h && <h2 className="mt-10 mb-3 font-serif text-[22px] leading-snug">{b.h}</h2>}
              <p className={i === 0 ? 'text-ink' : 'text-[#333]'}>{b.p}</p>
            </div>
          ))}
          <div className="mt-12 border-t border-line pt-8">
            <Link href="/belanja" className="link-caps">Belanja koleksi kriya</Link>
          </div>
        </div>
      </article>

      <section className="bg-soft">
        <div className="container-page py-18 lg:py-20">
          <h2 className="title-caps mb-8">Catatan lainnya</h2>
          <div className="grid gap-x-10 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/catatan/${o.slug}`} className="group block border-t border-line-2 py-6">
                <p className="eyebrow mb-1.5 text-muted">{o.tag}</p>
                <h3 className="mb-1.5 font-serif text-[19px] leading-snug group-hover:underline group-hover:underline-offset-4">{o.title}</h3>
                <p className="text-sm text-muted">{o.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
