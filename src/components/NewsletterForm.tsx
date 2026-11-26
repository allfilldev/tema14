'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) return <p className="text-sm font-semibold">Terima kasih, kabar berikutnya akan kami kirim ke emailmu.</p>;
  return (
    <form
      className="flex"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="nl-email" className="sr-only">Alamat email</label>
      <input id="nl-email" type="email" required placeholder="Email kamu" autoComplete="email" className="h-12 min-w-0 flex-1 border border-r-0 border-line-2 px-3.5 placeholder:text-faint focus:border-ink focus:outline-none" />
      <button type="submit" className="caps h-12 bg-ink px-5 text-[11px] text-white hover:bg-black">Kirim</button>
    </form>
  );
}
