# Karsa Kriya, Tema Toko Kriya dan Hampers

Showcase tema e-commerce Bratamedia: toko kriya buatan tangan (tenun ikat, keramik, anyaman rotan, ukir kayu) dengan koleksi hampers dan checkout via WhatsApp. Statis penuh, tanpa backend dan CMS.

## Stack
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, font Libre Caslon Text dan Mulish (self-host di `src/fonts`).

## Jalankan
```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # cek build production
```

## Halaman
- `/` Beranda: hero dengan header transparan, nilai, favorit pelanggan, jelajahi menurut teknik, hampers kriya, kutipan, catatan
- `/belanja` dan `/belanja/[kategori]` Koleksi (semua, favorit, hampers, tenun-ikat, keramik, anyaman-rotan, ukir-kayu): chip filter cepat, panel filter teknik dan harga, urutan, tampilan grid, halaman
- `/produk/[slug]` Detail produk: galeri, pilihan varian, ucapan kartu, jumlah (paket kantor minimal 20), tambah ke keranjang, pesan langsung via WhatsApp, info pembuat, produk pasangan
- `/keranjang` Keranjang dan form pengiriman, checkout terkirim sebagai pesan WhatsApp
- `/tentang` Cerita, cara kerja, tabel mitra pengrajin
- `/catatan` dan `/catatan/[slug]` Jurnal dengan filter kategori dan muat lebih banyak
- `/bantuan` Cara pesan, perawatan, pesanan kantor, FAQ

Filter cepat bisa dibuka lewat tautan, contoh `/belanja/hampers?filter=untuk-kantor`.

## Ubah konten
Semua konten ada di `src/content/`:
- `site.ts`: kontak, pengumuman, menu, teknik, nilai, mitra pengrajin, FAQ, tautan footer
- `products.ts`: produk, harga, harga coret, varian, isi paket, minimal pesan
- `catalog.ts`: daftar koleksi, filter cepat, rentang harga, urutan
- `notes.ts`: artikel catatan
- Logo All Fill Dev: satu warna, ganti warnanya lewat token `--color-logo` (dan `--color-logo-light` untuk latar gelap) di `src/app/globals.css`
- Warna dan font: `src/app/globals.css` (blok `@theme`)

Keranjang disimpan di localStorage browser.

## Gambar
Gambar di `public/images/` hasil generate dari dokumen "Prompt Generate Gambar: Karsa Kriya". File asli (jpg) disimpan di luar repo, di `E-Commerce/_assets/karsa-kriya/raw/`. Untuk mengganti, pakai nama dan ukuran yang sama:

| Folder | File | Ukuran |
|---|---|---|
| `images/` | hero, cerita-bg, kutipan-bg | 1920x1000, 1920x900, 1920x900 |
| `images/` | catatan-utama, tentang-hero | 1600x1000, 1920x700 |
| `images/` | teknik, hampers-utama, awal-mula | 1000x1250, 1000x1250, 1000x1200 |
| `images/produk/` | set-teh-tanah-liat, kotak-tenun-ikat, lilin-kedelai, tasbih-kayu, bingkisan-kain-tenun-1 sampai 5 | 1000x1250 |
| `images/produk/` | kotak-jati-lebaran, tas-tenun-untuk-ibu, gift-set-teh-sore, kain-pembungkus, kotak-putih-kantor, kotak-jati-keluarga, set-teh-bunga | 1000x1000 |
| `images/catatan/` | cangkir-tanah-liat, bingkisan-lebaran, penganyam-rotan, melipat-kain, warna-alam, hadiah-kantor | 600x600 |

Setelah mengganti gambar, hapus folder `.next` supaya cache gambar lama tidak terpakai.

## Deploy
URL di `src/content/site.ts` (`site.url`) diisi `https://tema14.allfilldev.com`. Ganti kalau subdomainnya berbeda.
