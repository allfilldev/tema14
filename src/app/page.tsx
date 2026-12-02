import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { collectionHref, techniqueCount } from '@/content/catalog';
import { notes } from '@/content/notes';
import { getProduct, products } from '@/content/products';
import { homeHampers, techniques, values } from '@/content/site';
import { rupiah, WA_CONTACT_URL } from '@/lib/utils';

export default function HomePage() {
  const favorites = products.filter((p) => p.favorite).slice(0, 4);
  const [featured, ...rest] = notes;

  return (
    <>
      {/* Hero: header transparan menumpang di atas foto (lihat .site-header di globals.css). */}
      <section className="relative -mt-[var(--header-h)] h-[80svh] min-h-[540px] overflow-hidden lg:h-[760px]">
        <Image src="/images/hero.webp" alt="Penenun bekerja di teras rumah kayu" fill priority sizes="100vw" className="hero-zoom object-cover object-[center_35%]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4),rgba(0,0,0,0)_24%,rgba(0,0,0,0)_45%,rgba(0,0,0,0.6))]" />
        <div className="absolute inset-x-0 bottom-14 px-5 text-center text-white lg:bottom-22">
          <h1 className="mx-auto max-w-4xl font-serif text-[26px] leading-snug font-normal tracking-[0.12em] uppercase sm:text-[34px] lg:text-[46px] lg:tracking-[0.16em]">
            Setiap simpul punya nama pembuatnya
          </h1>
          <Link href="/belanja" style={{ '--d': 3 } as CSSProperties} className="hero-in btn press mt-6 bg-white text-ink hover:bg-sun lg:mt-7">
            Mulai menjelajah
          </Link>
        </div>
      </section>

      {/* Nilai */}
      <section className="container-page flex flex-wrap gap-x-16 gap-y-8 py-20 lg:py-28">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="eyebrow mb-3.5 text-muted">Kenapa Karsa</p>
          <h2 data-reveal="" className="font-serif text-[28px] leading-tight sm:text-[34px] lg:text-[42px]">
            Belanja yang ikut <em className="mark-sun">menjaga tradisi</em> tetap hidup.
          </h2>
        </div>
        <ol data-reveal-stagger="" className="min-w-0 flex-[1.4_1_560px]">
          {values.map((v) => (
            <li key={v.n} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 border-t border-line py-6 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-5">
              <span className="font-serif text-[26px] leading-none sm:text-[30px]">{v.n}</span>
              <div>
                <h3 className="caps mb-1.5 text-[13px] tracking-[0.18em]">{v.title}</h3>
                <p className="text-muted">{v.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Favorit */}
      <section className="container-page pb-20 lg:pb-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-9">
          <div>
            <p className="eyebrow mb-2 text-muted">Paling dicari bulan ini</p>
            <h2 data-reveal="" className="title-caps">Favorit pelanggan</h2>
          </div>
          <Link href="/belanja/favorit" className="link-caps">Lihat semua favorit</Link>
        </div>
        <div data-reveal-stagger="" className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-7">
          {favorites.map((p) => (
            <ProductCard key={p.slug} product={p} variant="favorit" />
          ))}
        </div>
      </section>

      {/* Teknik */}
      <section id="teknik" className="bg-soft">
        <div className="container-page flex flex-wrap items-center gap-x-16 gap-y-10 py-20 lg:py-24">
          <div className="relative aspect-[4/5] min-w-0 flex-[1_1_440px] lg:aspect-auto lg:h-[600px]">
            <Image src="/images/teknik.webp" alt="Tangan penenun menyusun benang tenun ikat" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <Link href="/belanja/tenun-ikat" className="eyebrow absolute bottom-5 left-5 bg-sun px-3.5 py-2 text-ink hover:bg-white">
              Koleksi baru: tenun ikat Lombok
            </Link>
          </div>
          <div data-reveal-stagger="" className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-2.5 text-muted">Pilih dari cara membuatnya</p>
            <h2 className="title-caps mb-7">Jelajahi menurut teknik</h2>
            {techniques.map((t) => (
              <Link key={t.id} href={collectionHref(t.id)} className="group flex items-center justify-between gap-5 border-t border-line-2 py-6">
                <span>
                  <span className="block font-serif text-[26px] leading-tight lg:text-[34px]">{t.name}</span>
                  <span className="text-sm text-muted">
                    {t.origin} · {techniqueCount(t.id)} produk
                  </span>
                </span>
                <Icon name="arrow" size={28} stroke={1.4} className="shrink-0 transition-transform group-hover:translate-x-1.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hampers */}
      <section id="hampers" className="bg-sun">
        <div className="container-page flex flex-wrap-reverse items-center gap-x-16 gap-y-10 py-20 lg:py-24">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-2.5">Hadiah yang tidak berakhir di tempat sampah</p>
            <h2 data-reveal="" className="mb-3.5 font-serif text-[30px] leading-tight tracking-[0.12em] uppercase lg:text-[44px]">Hampers Kriya</h2>
            <p className="mb-8 max-w-[520px]">Wadahnya tas tenun, kain pembungkus, atau kotak jati yang tetap dipakai setelah isinya habis. Kartu ucapan kami tulis tangan.</p>
            <ul data-reveal-stagger="" className="border-t border-ink">
              {homeHampers.map(({ slug, items }) => {
                const p = getProduct(slug)!;
                return (
                  <li key={slug} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-ink py-5">
                    <div className="min-w-0 flex-[1_1_260px]">
                      <p className="font-serif text-[15px] tracking-[0.12em] uppercase">{p.name}</p>
                      <p className="mt-0.5 text-sm">{items}</p>
                    </div>
                    <p className="text-base font-bold">
                      {rupiah(p.price)}
                      {p.compareAt && (
                        <s className="ml-2 font-normal text-sun-ink">
                          <span className="sr-only">harga sebelumnya </span>
                          {rupiah(p.compareAt)}
                        </s>
                      )}
                    </p>
                    <Link href={`/produk/${p.slug}`} aria-label={`Pesan ${p.name}`} className="caps ml-auto bg-ink px-4.5 py-3 text-[11px] tracking-[0.14em] text-white hover:bg-black">
                      Pesan
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm">
              Butuh 20 kotak atau lebih untuk kantor?{' '}
              <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                Minta penawaran lewat WhatsApp
              </a>
            </p>
            <Link href="/belanja/hampers" className="link-caps mt-7 inline-block">Lihat semua hampers</Link>
          </div>
          <div className="relative aspect-[4/5] min-w-0 flex-[1_1_440px] lg:aspect-auto lg:h-[620px]">
            <Image src="/images/hampers-utama.webp" alt="Hampers kriya dalam keranjang rotan dan kain tenun" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Kutipan */}
      <section className="relative flex min-h-[620px] items-end lg:items-center">
        <Image src="/images/cerita-bg.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_center]" />
        <div className="container-page relative pt-64 pb-10 lg:py-20">
          <div className="max-w-[560px] bg-white p-7 sm:p-12">
            <p className="eyebrow mb-4 text-muted">Cara kami bekerja</p>
            <blockquote className="font-serif text-xl leading-normal sm:text-[26px] sm:leading-[1.4]">
              “Kami tidak menawar harga dari pengrajin. Harganya disepakati bersama, dan nama desa pembuatnya tertulis di setiap label.”
            </blockquote>
            <p className="mt-5 mb-6 text-muted">Tim Karsa Kriya</p>
            <Link href="/tentang#mitra" className="link-caps">Kenali para pengrajin</Link>
          </div>
        </div>
      </section>

      {/* Catatan */}
      <section id="catatan" className="container-page py-20 lg:py-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-9">
          <h2 data-reveal="" className="title-caps">Catatan dari bengkel</h2>
          <Link href="/catatan" className="link-caps">Semua catatan</Link>
        </div>
        <div className="flex flex-wrap gap-12">
          <Link href={`/catatan/${featured.slug}`} className="group min-w-0 flex-[1.3_1_520px]">
            <div className="relative aspect-[16/10] overflow-hidden bg-soft">
              <Image src={featured.image} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
            </div>
            <p className="eyebrow mt-5 mb-2 text-muted">{featured.tag}</p>
            <h3 className="mb-2 font-serif text-xl leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-2xl">{featured.title}</h3>
            <p className="text-muted">{featured.excerpt}</p>
          </Link>
          <div data-reveal-stagger="" className="flex min-w-0 flex-[1_1_380px] flex-col">
            {rest.slice(0, 3).map((n) => (
              <Link key={n.slug} href={`/catatan/${n.slug}`} className="group block border-t border-line py-6">
                <p className="eyebrow mb-1.5 text-muted">{n.tag}</p>
                <h3 className="mb-1.5 font-serif text-[19px] leading-snug group-hover:underline group-hover:underline-offset-4">{n.title}</h3>
                <p className="text-sm text-muted">{n.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

