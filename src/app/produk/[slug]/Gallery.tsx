'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Badge } from '@/components/ProductCard';
import { cn } from '@/lib/utils';

export function Gallery({ images, name, badge }: { images: string[]; name: string; badge?: string }) {
  const [active, setActive] = useState(0);
  const many = images.length > 1;

  return (
    <div className={cn('min-w-0 flex-[1.15_1_560px]', many && 'flex flex-col gap-3 lg:grid lg:grid-cols-[84px_minmax(0,1fr)] lg:gap-4')}>
      <div className="relative aspect-[4/5] overflow-hidden bg-soft lg:order-2">
        <Image src={images[active]} alt={`${name}, foto ${active + 1}`} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        {badge && <Badge large>{badge}</Badge>}
      </div>
      {many && (
        <div className="grid grid-cols-5 gap-2 lg:order-1 lg:flex lg:flex-col lg:gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Lihat foto ${i + 1}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn('relative aspect-square overflow-hidden border bg-soft', i === active ? 'border-ink' : 'border-transparent hover:border-line-2')}
            >
              <Image src={src} alt="" fill sizes="84px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
