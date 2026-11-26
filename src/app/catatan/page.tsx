import type { Metadata } from 'next';
import { NotesList } from './NotesList';

export const metadata: Metadata = {
  title: 'Catatan dari Bengkel',
  description: 'Cerita pengrajin, cara merawat barang kriya, dan ide hadiah yang tidak dibuang.',
  alternates: { canonical: '/catatan' },
};

export default function CatatanPage() {
  return (
    <section className="container-page pt-12 pb-18 text-center lg:pt-16 lg:pb-22">
      <h1 className="font-serif text-[28px] font-normal tracking-[0.18em] uppercase lg:text-4xl lg:tracking-[0.2em]">Catatan dari bengkel</h1>
      <p className="mx-auto mt-3 mb-7 max-w-[520px] text-muted">Cerita pengrajin, cara merawat barang kriya, dan ide hadiah yang tidak dibuang.</p>
      <NotesList />
    </section>
  );
}
