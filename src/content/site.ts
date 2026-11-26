import type { TechniqueId } from './types';

export const site = {
  name: 'Karsa Kriya',
  tagline: 'Kriya asli Indonesia',
  description:
    'Toko kriya dan hampers buatan tangan pengrajin desa: tenun ikat, keramik tanah liat, anyaman rotan, dan ukir kayu. Nama pembuatnya tertulis di setiap label. Dikirim dari Semarang.',
  url: 'https://tema13.allfilldev.com',
  city: 'Semarang',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    maps: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: 'https://www.instagram.com/allfilldev',
    instagramHandle: '@allfilldev',
  },
  announcement: {
    lead: 'Kriya asli Indonesia, dikirim dari Semarang',
    strong: 'Ongkir ditanggung untuk hampers ke seluruh Jawa',
    /** Versi pendek untuk layar HP. */
    short: 'Gratis ongkir hampers ke seluruh Jawa',
  },
};

export type NavItem = { id: 'favorit' | 'belanja' | 'hampers' | 'tentang' | 'catatan'; label: string; href: string };

export const nav: NavItem[] = [
  { id: 'favorit', label: 'Favorit', href: '/belanja/favorit' },
  { id: 'belanja', label: 'Belanja', href: '/belanja' },
  { id: 'hampers', label: 'Hampers', href: '/belanja/hampers' },
  { id: 'tentang', label: 'Tentang', href: '/tentang' },
  { id: 'catatan', label: 'Catatan', href: '/catatan' },
];

export const techniques: { id: TechniqueId; name: string; origin: string }[] = [
  { id: 'tenun-ikat', name: 'Tenun ikat', origin: 'Lombok dan Sumba' },
  { id: 'keramik', name: 'Keramik tanah liat', origin: 'Kasongan, Bantul' },
  { id: 'anyaman-rotan', name: 'Anyaman rotan', origin: 'Kalimantan Tengah' },
  { id: 'ukir-kayu', name: 'Ukir kayu', origin: 'Jepara' },
];

export const values = [
  { n: '01', title: 'Teknik turun-temurun', text: 'Ikat, anyam, dan putar tanah liat dipelajari dari orang tua, bukan dari mesin.' },
  { n: '02', title: 'Tanpa cetakan pabrik', text: 'Karena dibentuk tangan, tidak ada dua barang yang benar-benar kembar.' },
  { n: '03', title: 'Sisa kain jadi pembungkus', text: 'Potongan tenun yang tidak terpakai kami jahit jadi kain pembungkus kado.' },
];

/** Tiga hampers yang tampil di section kuning beranda. */
export const homeHampers = [
  { slug: 'bingkisan-kain-tenun', items: 'Kain pembungkus tenun, teh lokal, cangkir tanah liat' },
  { slug: 'kotak-jati-lebaran', items: 'Kotak kayu jati, kurma, sirup, dua toples kue' },
  { slug: 'tas-tenun-untuk-ibu', items: 'Tas tenun, tasbih kayu, lilin aroma' },
];

/** Ikon: path SVG 24x24 bergaris. */
export const usps = [
  { title: 'Penghasilan untuk desa', text: 'Harga disepakati bersama pengrajin.', icon: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z' },
  { title: 'Garansi perbaikan', text: 'Anyaman dan kayu rusak kami perbaiki.', icon: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z' },
  { title: 'Bayar sesuai pilihanmu', text: 'Transfer, QRIS, atau e-wallet.', icon: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z' },
  { title: 'Ongkir ditanggung', text: 'Hampers ke seluruh Pulau Jawa.', icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
];

export const principles = [
  { n: '01', title: 'Harga disepakati, bukan ditawar', text: 'Pengrajin menentukan harga kerjanya. Kami menambahkan biaya kemasan dan pengiriman secara terbuka.' },
  { n: '02', title: 'Bahan dari sekitar desa', text: 'Rotan, tanah liat, dan benang diambil dari pemasok terdekat dengan tiap kelompok.' },
  { n: '03', title: 'Kemasan tanpa plastik', text: 'Kertas daur ulang dan potongan kain tenun menggantikan bubble wrap plastik.' },
];

/** Mitra pengrajin (fiktif). `group` dipakai juga oleh produk untuk blok "Kenali pembuatnya". */
export const partners = [
  {
    group: 'Kelompok Tenun Lestari',
    region: 'Sukarara, Lombok',
    regionLong: 'Lombok Tengah',
    tech: 'Tenun ikat',
    about: 'Dua belas penenun perempuan yang bekerja dari rumah masing-masing. Satu kain pembungkus butuh sekitar empat hari, dari menyusun benang sampai memotong ujung kain.',
  },
  {
    group: 'Sanggar Gerabah Tanah Merah',
    region: 'Kasongan, Bantul',
    regionLong: 'Kasongan, Bantul',
    tech: 'Keramik tanah liat',
    about: 'Sanggar keluarga dengan tiga tungku pembakaran. Tanah liat diambil dari sawah sekitar desa, dibentuk di meja putar kaki, lalu dijemur dua hari sebelum dibakar.',
  },
  {
    group: 'Penganyam Desa Hulu',
    region: 'Katingan, Kalteng',
    regionLong: 'Katingan, Kalimantan Tengah',
    tech: 'Anyaman rotan',
    about: 'Rotan dipanen dari kebun warga, dijemur, lalu dibelah tipis dengan pisau kecil. Satu nampan anyaman selesai dalam dua sampai tiga hari.',
  },
  {
    group: 'Bengkel Ukir Sido Makmur',
    region: 'Jepara, Jateng',
    regionLong: 'Jepara, Jawa Tengah',
    tech: 'Ukir kayu',
    about: 'Bengkel kecil dengan lima tukang ukir. Kayu jati yang dipakai adalah sisa potongan mebel, jadi tidak ada pohon yang ditebang khusus untuk kotak kami.',
  },
  {
    group: 'Studio Karsa',
    region: 'Semarang, Jateng',
    regionLong: 'Semarang',
    tech: 'Lilin dan pengemasan',
    about: 'Tim kecil kami di Semarang menuang lilin, menyusun isi hampers, dan menulis kartu ucapan dengan tangan satu per satu.',
  },
];

export const orderSteps = [
  { title: 'Pilih produk', text: 'Pilih varian, jumlah, dan tulis ucapan kartu untuk hampers.' },
  { title: 'Checkout lewat WhatsApp', text: 'Isi data pengiriman, pesanan terkirim otomatis ke admin.' },
  { title: 'Konfirmasi dan bayar', text: 'Admin mengirim total, ongkir, dan rekening. Bayar lewat transfer, QRIS, atau e-wallet.' },
  { title: 'Dikemas dan dikirim', text: 'Paket dikirim 1 sampai 2 hari kerja. Nomor resi dikirim lewat WhatsApp.' },
];

export const careGuides = [
  { title: 'Tenun ikat', text: 'Cuci dengan tangan memakai air dingin dan sabun lembut. Jangan diperas, jemur di tempat teduh agar warna alam tidak pudar.' },
  { title: 'Keramik tanah liat', text: 'Hindari perubahan suhu mendadak, misalnya dari kulkas langsung ke air panas. Cuci dengan tangan, tidak disarankan masuk mesin cuci piring.' },
  { title: 'Anyaman rotan', text: 'Bersihkan debu dengan kuas kering. Jauhkan dari tempat lembap supaya tidak berjamur, dan angin-anginkan sesekali.' },
  { title: 'Ukir kayu', text: 'Lap dengan kain kering. Oleskan minyak kayu tipis tiap enam bulan supaya serat tidak kering dan retak.' },
];

export const faqs = [
  { q: 'Berapa lama pesanan dikirim?', a: 'Produk siap kirim dikemas dan dikirim 1 sampai 2 hari kerja setelah pembayaran. Pesanan kantor di atas 50 kotak butuh waktu produksi sekitar 7 hari kerja.' },
  { q: 'Benarkah ongkir ditanggung?', a: 'Ongkir ditanggung untuk pembelian hampers ke alamat di Pulau Jawa. Di luar Jawa dan untuk produk satuan, ongkir dihitung saat konfirmasi.' },
  { q: 'Kenapa warna produk sedikit berbeda dari foto?', a: 'Semua barang dibuat tangan dan banyak memakai pewarna alam, jadi warna dan motif tiap helai atau tiap cangkir bisa sedikit berbeda. Itu bagian dari karakternya.' },
  { q: 'Bagaimana kalau barang rusak saat diterima?', a: 'Kirim foto atau video unboxing lewat WhatsApp paling lambat 2 hari setelah paket diterima. Kami ganti isi yang rusak tanpa biaya.' },
  { q: 'Apakah kartu ucapan benar-benar ditulis tangan?', a: 'Ya. Tim kami menulis ucapan Anda di kartu kertas daur ulang, maksimal 120 karakter per kartu.' },
  { q: 'Bisa kirim hampers ke banyak alamat?', a: 'Bisa. Tulis daftar alamat di kolom catatan saat checkout, atau kirim file daftar alamat ke admin lewat WhatsApp.' },
];

export const footerLinks = {
  belanja: [
    { label: 'Tenun ikat', href: '/belanja/tenun-ikat' },
    { label: 'Keramik', href: '/belanja/keramik' },
    { label: 'Anyaman', href: '/belanja/anyaman-rotan' },
    { label: 'Hampers kriya', href: '/belanja/hampers' },
  ],
  bantuan: [
    { label: 'Cara pesan', href: '/bantuan#cara-pesan' },
    { label: 'Merawat produk', href: '/bantuan#perawatan' },
    { label: 'Pesanan kantor', href: '/bantuan#kantor' },
    { label: 'Pertanyaan umum', href: '/bantuan#faq' },
  ],
};
