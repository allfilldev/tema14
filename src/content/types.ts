export type TechniqueId = 'tenun-ikat' | 'keramik' | 'anyaman-rotan' | 'ukir-kayu';
export type TagId = 'untuk-ibu' | 'untuk-kantor' | 'lebaran';

export type OptionValue = { label: string; color?: string; price?: number };

/** Satu pilihan varian per produk: swatch warna atau teks (ukuran, aroma). */
export type ProductOption = { name: string; kind: 'swatch' | 'text'; values: OptionValue[] };

export type Product = {
  slug: string;
  name: string;
  type: 'produk' | 'hampers';
  techniques: TechniqueId[];
  tags: TagId[];
  /** Kelompok pengrajin, harus sama dengan `group` di daftar mitra (site.ts). */
  maker: string;
  /** Nama daerah singkat untuk kartu produk: "Buatan Kasongan". */
  makerShort: string;
  /** Baris asal di halaman detail. */
  origin: string;
  price: number;
  compareAt?: number;
  badge?: 'Terlaris' | 'Baru' | 'Kantor';
  /** Isi singkat untuk kartu di halaman koleksi. */
  summary: string;
  /** Keterangan varian di bawah harga: "4 motif kain". */
  variantNote: string;
  option?: ProductOption;
  images: string[];
  contents: string[];
  about: string;
  care: string;
  /** Jumlah minimum per pesanan (paket kantor). */
  minOrder?: number;
  /** Tampilkan kolom ucapan kartu tulisan tangan. */
  cardMessage?: boolean;
  favorite?: boolean;
  /** Dipakai untuk urutan "Paling laris". */
  popularity: number;
  /** Tanggal masuk katalog (YYYY-MM-DD), dipakai untuk urutan "Terbaru". */
  addedAt: string;
};

export type NoteBlock = { h?: string; p: string };

export type Note = {
  slug: string;
  tag: 'Di balik tenun' | 'Panduan' | 'Hampers' | 'Pengrajin';
  date: string;
  minutes: number;
  title: string;
  excerpt: string;
  image: string;
  /** Gambar lebar 16:10 (artikel utama). Selain itu gambar persegi. */
  wide?: boolean;
  body: NoteBlock[];
};
