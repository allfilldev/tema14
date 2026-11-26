import { Breadcrumb } from '@/components/Breadcrumb';
import { getCollection } from '@/content/catalog';
import { techniques } from '@/content/site';
import { WA_CONTACT_URL } from '@/lib/utils';
import { Catalog } from './Catalog';

export function CollectionView({ slug }: { slug: string }) {
  const c = getCollection(slug)!;
  const isTechnique = techniques.some((t) => t.id === slug);
  const crumbs = slug === 'semua' ? [{ label: 'Belanja' }] : isTechnique ? [{ label: 'Belanja', href: '/belanja' }, { label: c.crumb }] : [{ label: c.crumb }];

  return (
    <>
      <section className="container-page pt-12 pb-9 text-center lg:pt-16 lg:pb-10">
        <Breadcrumb items={crumbs} className="mb-3" />
        <h1 className="font-serif text-[28px] font-normal tracking-[0.18em] uppercase lg:text-4xl lg:tracking-[0.2em]">{c.title}</h1>
        <p className="mx-auto mt-3.5 max-w-[560px] text-muted">{c.description}</p>
      </section>

      <Catalog slug={slug} />

      <section id="kantor" className="container-page mb-20 lg:mb-22">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 border border-ink p-7 sm:px-12 sm:py-10">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-2 text-muted">Pesanan kantor</p>
            <h2 className="mb-2 font-serif text-[22px] leading-snug sm:text-[26px]">Kirim ke klien dan tim, mulai 20 kotak.</h2>
            <p className="text-muted">Kartu dan stiker berlogo perusahaan, isi bisa disesuaikan budget, dan kami bantu kirim ke banyak alamat sekaligus.</p>
          </div>
          <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn w-full bg-ink text-white hover:bg-black sm:w-auto">
            Minta penawaran
          </a>
        </div>
      </section>
    </>
  );
}
