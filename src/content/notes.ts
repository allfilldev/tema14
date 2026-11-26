import type { Note } from './types';

/** Catatan pertama adalah artikel utama (tampil besar di beranda dan halaman Catatan). */
export const notes: Note[] = [
  {
    slug: 'tiga-bulan-untuk-satu-helai',
    tag: 'Di balik tenun',
    date: '22 Nov 2026',
    minutes: 6,
    title: 'Tiga bulan untuk satu helai: kenapa tenun ikat tidak bisa dikejar',
    excerpt: 'Dari mengikat benang sampai mencelup warna alam, semua dikerjakan bertahap oleh satu keluarga. Kami ikut tiga hari di Lombok Tengah untuk melihat prosesnya.',
    image: '/images/catatan-utama.webp',
    wide: true,
    body: [
      { p: 'Pagi di Sukarara dimulai dengan suara kayu beradu. Di teras hampir setiap rumah ada alat tenun gedogan, dan di sampingnya gulungan benang yang sudah diikat rapat dengan tali rafia.' },
      { h: 'Mengikat sebelum mewarnai', p: 'Motif tenun ikat tidak digambar di atas kain. Motifnya dibuat sejak masih berupa benang: bagian yang tidak ingin terkena warna diikat kuat, lalu benang dicelup. Untuk satu motif berwarna tiga, proses ikat dan celup diulang tiga kali.' },
      { h: 'Warna yang menunggu cuaca', p: 'Pewarna alam dari kulit kayu, akar mengkudu, dan daun indigo butuh panas matahari untuk meresap. Saat musim hujan, satu tahap pewarnaan bisa mundur sampai dua minggu.' },
      { h: 'Menenun di sela pekerjaan rumah', p: 'Para penenun bekerja di sela mengurus rumah dan sawah. Satu helai kain sarung bisa selesai dalam tiga bulan, sedangkan kain pembungkus kecil kami butuh sekitar empat hari.' },
      { p: 'Karena itu stok tenun kami selalu terbatas. Kami lebih memilih menunggu daripada meminta penenun mempercepat pekerjaan yang memang tidak bisa dikejar.' },
    ],
  },
  {
    slug: 'merawat-cangkir-tanah-liat',
    tag: 'Panduan',
    date: '18 Nov 2026',
    minutes: 3,
    title: 'Cangkir tanah liat bisa awet puluhan tahun, asal tiga hal ini',
    excerpt: 'Hindari perubahan suhu mendadak dan sabun keras.',
    image: '/images/catatan/cangkir-tanah-liat.webp',
    body: [
      { p: 'Keramik tanah liat dari Kasongan dibakar di tungku kayu, jadi strukturnya kuat tapi masih berpori. Tiga kebiasaan kecil ini membuatnya awet.' },
      { h: '1. Jangan kaget suhu', p: 'Jangan menuang air mendidih ke cangkir yang baru keluar dari kulkas. Bilas dulu dengan air hangat supaya suhunya naik perlahan.' },
      { h: '2. Sabun lembut saja', p: 'Sabun keras dan sabut kasar mengikis permukaan yang tidak berglasir. Cukup bilas dengan air dan sabun cuci piring biasa, lalu keringkan terbalik.' },
      { h: '3. Biarkan kering sempurna', p: 'Simpan setelah benar-benar kering supaya pori-pori tidak lembap dan berbau. Sesekali jemur sebentar di bawah matahari pagi.' },
    ],
  },
  {
    slug: 'bingkisan-lebaran-wadah-dipakai',
    tag: 'Hampers',
    date: '12 Nov 2026',
    minutes: 4,
    title: 'Ide bingkisan Lebaran yang wadahnya tetap dipakai',
    excerpt: 'Dari tas tenun sampai kotak jati untuk perhiasan.',
    image: '/images/catatan/bingkisan-lebaran.webp',
    body: [
      { p: 'Setiap Lebaran, banyak parsel berakhir dengan keranjang plastik dan kertas kado di tempat sampah. Padahal wadahnya bisa jadi bagian dari hadiah.' },
      { h: 'Tas tenun untuk ibu', p: 'Tas jinjing tenun cukup untuk membawa mukena dan sajadah ke masjid. Isinya bisa tasbih kayu dan lilin aroma.' },
      { h: 'Kotak jati untuk keluarga', p: 'Kotak kayu jati dengan tutup geser tetap dipakai bertahun-tahun untuk menyimpan perhiasan, surat, atau uang THR anak-anak.' },
      { h: 'Kain pembungkus untuk siapa saja', p: 'Kain tenun 70 x 70 cm menggantikan kertas kado, lalu bisa dipakai lagi untuk membungkus hadiah berikutnya.' },
    ],
  },
  {
    slug: 'sehari-bersama-penganyam-rotan',
    tag: 'Pengrajin',
    date: '5 Nov 2026',
    minutes: 5,
    title: 'Sehari bersama penganyam rotan di Kalimantan Tengah',
    excerpt: 'Rotan dipanen, dijemur, lalu dibelah tipis dengan tangan.',
    image: '/images/catatan/penganyam-rotan.webp',
    body: [
      { p: 'Di Katingan, rotan tumbuh di kebun warga di pinggir hutan. Batang yang sudah cukup tua dipanen, dibersihkan durinya, lalu dijemur sampai warnanya berubah kuning gading.' },
      { h: 'Dibelah dengan pisau kecil', p: 'Setelah kering, batang rotan dibelah menjadi bilah-bilah tipis dengan pisau kecil. Ketebalan bilah menentukan seberapa rapat anyaman nantinya.' },
      { h: 'Dua sampai tiga hari untuk satu nampan', p: 'Satu nampan untuk gift set kami dianyam dalam dua sampai tiga hari, termasuk merapikan bibir nampan agar tidak tajam.' },
    ],
  },
  {
    slug: 'cara-melipat-kain-pembungkus',
    tag: 'Panduan',
    date: '28 Okt 2026',
    minutes: 3,
    title: 'Cara melipat kain pembungkus kado ala furoshiki',
    excerpt: 'Tiga lipatan dasar untuk kotak, botol, dan buku.',
    image: '/images/catatan/melipat-kain.webp',
    body: [
      { p: 'Kain pembungkus 70 x 70 cm cukup untuk sebagian besar hadiah. Ini tiga lipatan dasar yang paling sering kami pakai.' },
      { h: 'Untuk kotak', p: 'Letakkan kotak di tengah kain secara diagonal. Lipat dua sudut berseberangan ke atas kotak, lalu ikat dua sudut lainnya menjadi simpul di atas.' },
      { h: 'Untuk botol', p: 'Berdirikan botol di tengah kain, angkat dua sudut dan ikat di leher botol, lalu lilitkan dua sudut sisanya dan simpulkan di depan.' },
      { h: 'Untuk buku', p: 'Lipat kain menjadi segitiga, letakkan buku di tengah, gulung, lalu ikat kedua ujungnya seperti tas kecil.' },
    ],
  },
  {
    slug: 'warna-alam-tenun',
    tag: 'Di balik tenun',
    date: '20 Okt 2026',
    minutes: 4,
    title: 'Warna alam: dari kulit kayu sampai daun indigo',
    excerpt: 'Kenapa warna tenun alam tidak pernah persis sama.',
    image: '/images/catatan/warna-alam.webp',
    body: [
      { p: 'Merah bata dari akar mengkudu, biru dari daun indigo yang difermentasi, dan kuning dari kunyit atau kulit kayu nangka. Semua bahan ini diambil dari sekitar desa.' },
      { h: 'Setiap celupan berbeda', p: 'Kepekatan warna tergantung umur daun, lama fermentasi, dan cuaca saat menjemur. Dua kain dari bak celup yang sama pun bisa berbeda sedikit.' },
      { h: 'Makin dicuci, makin lembut', p: 'Warna alam memudar perlahan dan merata, bukan luntur belang. Banyak pembeli justru menyukai warna kain setelah dicuci beberapa kali.' },
    ],
  },
  {
    slug: 'hadiah-kantor-yang-personal',
    tag: 'Hampers',
    date: '9 Okt 2026',
    minutes: 4,
    title: 'Hadiah kantor yang tidak terasa seperti hadiah kantor',
    excerpt: 'Catatan dari 30 pesanan perusahaan tahun lalu.',
    image: '/images/catatan/hadiah-kantor.webp',
    body: [
      { p: 'Tahun lalu kami mengirim hampers untuk 30 perusahaan. Dari obrolan dengan tim HR dan penerima, ada beberapa pola yang membuat hadiah kantor terasa lebih personal.' },
      { h: 'Logo kecil saja', p: 'Penerima lebih suka logo perusahaan di kartu dan stiker, bukan dicetak besar di barangnya. Barangnya jadi tetap dipakai di rumah.' },
      { h: 'Tulis nama penerima', p: 'Kartu dengan nama penerima dan satu kalimat pendek dari atasannya jauh lebih diingat daripada ucapan umum.' },
      { h: 'Pilih isi yang habis dan yang awet', p: 'Kombinasi terbaik adalah isi yang habis dinikmati, seperti kue atau teh, dan wadah yang awet dipakai.' },
    ],
  },
];

export const noteTags = ['Di balik tenun', 'Panduan', 'Hampers', 'Pengrajin'] as const;

export const getNote = (slug: string) => notes.find((n) => n.slug === slug);
