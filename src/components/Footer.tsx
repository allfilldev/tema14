import Link from 'next/link';
import { footerLinks, site, usps } from '@/content/site';
import { WA_CONTACT_URL } from '@/lib/utils';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';

export function UspStrip() {
  return (
    <section aria-label="Keunggulan Karsa Kriya" className="bg-sun">
      <div className="container-page grid gap-x-8 gap-y-7 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
        {usps.map((u) => (
          <div key={u.title} className="flex items-start gap-3.5">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d={u.icon} />
            </svg>
            <div>
              <p className="caps mb-1">{u.title}</p>
              <p className="text-sm">{u.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <UspStrip />
      <footer>
        <div className="container-page flex flex-wrap justify-between gap-x-12 gap-y-10 pt-14 pb-10 lg:pt-16">
          <div className="w-full max-w-[340px] lg:w-auto lg:flex-[1_1_300px]">
            <Logo className="inline-flex h-11" />
            <p className="mt-4 mb-3.5 text-muted">Kabar koleksi baru dan jadwal hampers, paling banyak dua kali sebulan.</p>
            <NewsletterForm />
          </div>
          <FooterCol title="Belanja" links={footerLinks.belanja} />
          <FooterCol title="Bantuan" links={footerLinks.bantuan} />
          <div className="flex w-full max-w-[280px] flex-col gap-2 text-muted sm:w-auto">
            <p className="caps mb-1.5 tracking-[0.18em] text-ink">Hubungi kami</p>
            <a href={WA_CONTACT_URL} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp {site.contact.whatsappDisplay}</a>
            <a href={`mailto:${site.contact.email}`} className="hover:text-ink">{site.contact.email}</a>
            <a href={site.contact.maps} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{site.contact.address}</a>
            <span>{site.contact.hours}</span>
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Instagram {site.contact.instagramHandle}</a>
          </div>
        </div>
        <div className="container-page border-t border-line py-5 text-muted">
          <p className="eyebrow">© 2027 {site.name}</p>
        </div>
      </footer>
    </>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex min-w-36 flex-col gap-2 text-muted">
      <p className="caps mb-1.5 tracking-[0.18em] text-ink">{title}</p>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className="hover:text-ink">{l.label}</Link>
      ))}
    </div>
  );
}
