'use client';

import { cn } from '@/lib/utils';
import { Icon } from './Icon';

export function QtyInput({ value, onChange, min = 1, small, label }: { value: number; onChange: (v: number) => void; min?: number; small?: boolean; label: string }) {
  const h = small ? 'h-10' : 'h-[54px]';
  const w = small ? 'w-10' : 'w-11';
  return (
    <div className={cn('inline-flex shrink-0 items-center border border-line-2', h)}>
      <button type="button" aria-label={`Kurangi jumlah ${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className={cn('inline-flex items-center justify-center disabled:text-faint', w, h)}>
        <Icon name="minus" size={16} />
      </button>
      <span aria-live="polite" aria-label={`Jumlah ${value}`} className="min-w-8 text-center font-semibold tabular-nums">{value}</span>
      <button type="button" aria-label={`Tambah jumlah ${label}`} onClick={() => onChange(Math.min(999, value + 1))} className={cn('inline-flex items-center justify-center', w, h)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
