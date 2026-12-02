import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { partners, principles } from '@/content/site';
import { products } from '@/content/products';
import { WA_CONTACT_URL } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Tentang Kami',
  description: 'Karsa Kriya mempertemukan pengrajin desa dengan pembeli yang mencari barang buatan tangan. Kenali cara kami bekerja dan mitra pengrajin kami.',
  alternates: { canonical: '/tentang' },
};

const productCount = (group: string) => products.filter((p) => p.maker === group).length;

export default function TentangPage() {
  return (
    <>
      <section className="relative flex h-[420px] items-center justify-center overflow-hidden lg:h-[520px]">
        <Image src="/images/tentang-hero.webp" alt="Paviliun kayu tempat para penenun bekerja" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-6 text-center text-white">
          <p className="eyebrow mb-3 text-xs">Tentang kami</p>
          <h1 className="font-serif text-[28px] leading-snug font-normal tracking-[0.14em] uppercase sm:text-[40px] lg:text-[52px] lg:tracking-[0.16em]">Kriya yang pulang ke rumah</h1>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-[var(--gutter)] py-20 text-center lg:py-28">
        <p className="font-serif text-[21px] leading-[1.55] lg:text-[30px]">
          Karsa Kriya mempertemukan pengrajin di desa dengan orang-orang yang mencari barang yang dibuat <em>dengan sabar</em>. Kami tidak punya pabrik. Yang kami punya adalah jaringan penenun, penganyam, dan pembuat keramik yang kami kunjungi sendiri.
        </p>
      </section>

      <section className="container-page flex flex-wrap items-center gap-x-18 gap-y-10 pb-20 lg:pb-28">
        <div className="relative aspect-[5/6] min-w-0 flex-[1_1_520px] lg:aspect-auto lg:h-[600px]">
          <Image src="/images/awal-mula.webp" alt="Rak kayu berisi kain tenun terlipat" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="min-w-0 flex-[1_1_420px] text-muted">
          <p className="eyebrow mb-3">Awal mula</p>
          <h2 data-reveal="" className="mb-5 font-serif text-[26px] leading-tight text-ink lg:text-[32px]">Bermula dari satu lemari kain titipan.</h2>
          <p className="mb-4">Tahun 2019, seorang penenun dari Lombok menitipkan beberapa helai kain untuk dijual di Semarang. Kain itu habis dalam seminggu, dan pembelinya bertanya: siapa yang membuatnya?</p>
          <p className="mb-4">Pertanyaan itu jadi alasan kami ada. Sejak itu kami mencatat nama dan desa setiap pengrajin di label produk, dan menjual hanya barang yang asal-usulnya bisa kami ceritakan.</p>
          <p>Hampers kriya lahir belakangan, dari pembeli yang ingin memberi hadiah tapi tidak mau wadahnya berakhir di tempat sampah.</p>
        </div>
      </section>

      <section className="bg-soft">
        <div className="container-page py-20 lg:py-24">
          <h2 data-reveal="" className="title-caps mb-12 text-center">Cara kami bekerja</h2>
          <div data-reveal-stagger="" className="grid gap-10 md:grid-cols-3 md:gap-12">
            {principles.map((p) => (
              <div key={p.n} className="border-t border-ink pt-6">
                <p className="mb-3.5 font-serif text-[34px] leading-none">{p.n}</p>
                <h3 className="caps mb-2 text-[15px]">{p.title}</h3>
                <p className="text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mitra" className="container-page py-20 lg:py-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2 text-muted">Mitra pengrajin</p>
            <h2 data-reveal="" className="title-caps">Dari mana barang kami datang</h2>
          </div>
          <p className="max-w-[380px] text-muted">Setiap kelompok kami kunjungi minimal sekali setahun untuk menyepakati harga dan jadwal produksi.</p>
        </div>
        <table className="w-full border-t border-ink text-left">
          <caption className="sr-only">Daftar mitra pengrajin</caption>
          <thead className="hidden md:table-header-group">
            <tr className="eyebrow border-b border-line text-muted">
              <th scope="col" className="py-3.5 pr-6 font-normal">Daerah</th>
              <th scope="col" className="py-3.5 pr-6 font-normal">Teknik</th>
              <th scope="col" className="py-3.5 pr-6 font-normal">Kelompok</th>
              <th scope="col" className="py-3.5 font-normal">Produk</th>
            </tr>
          </thead>
          <tbody>
            {partners.map((m) => (
              <tr key={m.group} className="grid grid-cols-2 gap-x-4 gap-y-1 border-b border-line py-5 md:table-row md:py-0">
                <th scope="row" className="col-span-2 font-serif text-xl font-normal md:py-5.5 md:pr-6 md:text-[22px]">{m.region}</th>
                <td className="md:py-5.5 md:pr-6">{m.tech}</td>
                <td className="text-right text-muted md:py-5.5 md:pr-6 md:text-left">{m.group}</td>
                <td className="hidden text-muted md:table-cell md:py-5.5">{productCount(m.group)} produk</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="relative flex min-h-[560px] items-end lg:items-center">
        <Image src="/images/kutipan-bg.webp" alt="" fill sizes="100vw" className="object-cover object-[30%_center]" />
        <div className="container-page relative flex justify-end pt-64 pb-10 lg:py-18">
          <div className="max-w-[520px] bg-white p-7 sm:p-11">
            <blockquote className="font-serif text-xl leading-normal sm:text-2xl sm:leading-[1.45]">“Dulu kain kami dijual tanpa nama. Sekarang pembeli tahu siapa yang menenunnya.”</blockquote>
            <p className="mt-4.5 text-muted">Ibu Saniah, penenun di Sukarara</p>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-6 py-20 md:grid-cols-2 lg:py-24">
        <div className="bg-sun p-7 sm:p-11">
          <h2 data-reveal="" className="mb-2.5 font-serif text-[22px] leading-snug sm:text-2xl">Punya kelompok pengrajin?</h2>
          <p className="mb-6">Kami selalu mencari mitra baru. Ceritakan teknik dan produk kalian lewat WhatsApp.</p>
          <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-black">Ajukan kerja sama</a>
        </div>
        <div className="border border-ink p-7 sm:p-11">
          <h2 data-reveal="" className="mb-2.5 font-serif text-[22px] leading-snug sm:text-2xl">Hadiah untuk klien dan tim?</h2>
          <p className="mb-6 text-muted">Hampers kriya mulai 20 kotak, dengan kartu dan stiker berlogo perusahaan.</p>
          <Link href="/belanja/hampers?filter=untuk-kantor" className="btn border border-ink hover:bg-ink hover:text-white">Lihat hampers kantor</Link>
        </div>
      </section>
    </>
  );
}
