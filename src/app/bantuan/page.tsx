import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Icon } from '@/components/Icon';
import { careGuides, faqs, orderSteps } from '@/content/site';
import { WA_CONTACT_URL } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Bantuan',
  description: 'Cara pesan, merawat produk kriya, pesanan kantor, dan pertanyaan umum seputar Karsa Kriya.',
  alternates: { canonical: '/bantuan' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function BantuanPage() {
  return (
    <>
      <section className="container-page pt-12 pb-10 text-center lg:pt-16">
        <Breadcrumb items={[{ label: 'Bantuan' }]} className="mb-3" />
        <h1 className="font-serif text-[28px] font-normal tracking-[0.18em] uppercase lg:text-4xl lg:tracking-[0.2em]">Bantuan</h1>
        <nav aria-label="Isi halaman" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            ['Cara pesan', '#cara-pesan'],
            ['Merawat produk', '#perawatan'],
            ['Pesanan kantor', '#kantor'],
            ['Pertanyaan umum', '#faq'],
          ].map(([label, href]) => (
            <a key={href} href={href} className="link-caps">{label}</a>
          ))}
        </nav>
      </section>

      <section id="cara-pesan" className="container-page border-t border-line py-16 lg:py-20">
        <h2 data-reveal="" className="title-caps mb-10">Cara pesan</h2>
        <ol data-reveal-stagger="" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="border-t border-ink pt-5">
              <p className="mb-3 font-serif text-[30px] leading-none">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="caps mb-2 text-[13px]">{s.title}</h3>
              <p className="text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="perawatan" className="bg-soft">
        <div className="container-page py-16 lg:py-20">
          <h2 data-reveal="" className="title-caps mb-10">Merawat produk</h2>
          <div data-reveal-stagger="" className="grid gap-x-12 gap-y-8 md:grid-cols-2">
            {careGuides.map((c) => (
              <div key={c.title} className="border-t border-line-2 pt-5">
                <h3 className="mb-2 font-serif text-xl">{c.title}</h3>
                <p className="text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kantor" className="container-page py-16 lg:py-20">
        <div className="grid items-center gap-8 bg-sun p-7 sm:p-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow mb-2">Pesanan kantor</p>
            <h2 data-reveal="" className="mb-3 font-serif text-[24px] leading-snug lg:text-[30px]">Hampers untuk klien dan tim, mulai 20 kotak.</h2>
            <ul className="space-y-1.5">
              <li>Kartu dan stiker dengan logo perusahaan</li>
              <li>Isi disesuaikan dengan budget per kotak</li>
              <li>Kirim ke banyak alamat sekaligus, dengan daftar resi</li>
              <li>Faktur untuk keperluan kantor</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-black">
              <Icon name="whatsapp" size={18} className="text-sun" /> Minta penawaran
            </a>
            <Link href="/belanja/hampers?filter=untuk-kantor" className="link-caps text-center lg:text-right">Lihat hampers kantor</Link>
          </div>
        </div>
      </section>

      <section id="faq" className="container-page pb-20 lg:pb-24">
        <h2 data-reveal="" className="title-caps mb-8">Pertanyaan umum</h2>
        <div data-reveal-stagger="" className="max-w-[860px]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-line py-5 last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg leading-snug">
                {f.q}
                <Icon name="plus" size={18} className="shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
