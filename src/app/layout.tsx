import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { CartDrawer } from '@/components/CartDrawer';
import { CartProvider } from '@/components/CartProvider';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RevealObserver } from '@/components/RevealObserver';
import { ShowcaseCTA } from '@/components/ShowcaseCTA';
import { site } from '@/content/site';
import './globals.css';

// Font di-self-host di repo (tidak bergantung ke Google Fonts saat build).
const caslon = localFont({
  src: [
    { path: '../fonts/LibreCaslonText-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/LibreCaslonText-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/LibreCaslonText-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-caslon',
  display: 'swap',
});
const mulish = localFont({ src: '../fonts/Mulish-Variable.woff2', weight: '200 1000', variable: '--font-mulish', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Kriya dan Hampers Buatan Tangan`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', locale: 'id_ID', siteName: site.name },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#ffdd33' };

const storeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  address: { '@type': 'PostalAddress', streetAddress: site.contact.address, addressLocality: site.city, addressCountry: 'ID' },
  sameAs: [site.contact.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${caslon.variable} ${mulish.variable}`} suppressHydrationWarning>
      <head>
        {/* Tandai JS aktif sebelum halaman tampil, supaya animasi tidak berkedip. Tanpa JS, semua konten langsung terlihat. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CartProvider>
          <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
            Langsung ke konten
          </a>
          <div className="caps bg-sun px-4 py-2.5 text-center text-[11px] tracking-[0.1em] sm:tracking-[0.14em] lg:text-xs">
            <span className="hidden md:inline">{site.announcement.lead} · </span>
            <strong className="hidden font-bold sm:inline">{site.announcement.strong}</strong>
            <strong className="font-bold sm:hidden">{site.announcement.short}</strong>
          </div>
          <Header />
          <main id="konten">{children}</main>
          <Footer />
          <ShowcaseCTA />
          <RevealObserver />
          <CartDrawer />
        </CartProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      </body>
    </html>
  );
}
