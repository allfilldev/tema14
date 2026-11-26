import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-page py-28 text-center">
      <p className="eyebrow mb-3 text-muted">404</p>
      <h1 className="mb-4 font-serif text-3xl tracking-[0.14em] uppercase lg:text-4xl">Halaman tidak ditemukan</h1>
      <p className="mb-8 text-muted">Mungkin produk ini sudah habis atau tautannya berubah.</p>
      <Link href="/belanja" className="btn bg-ink text-white hover:bg-black">Lihat koleksi</Link>
    </section>
  );
}
