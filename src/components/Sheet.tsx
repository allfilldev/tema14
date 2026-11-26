'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from './Icon';

/** Panel geser dari kiri atau kanan: keranjang, filter, menu mobile. */
export function Sheet({
  open,
  onClose,
  side = 'right',
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  side?: 'left' | 'right';
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="Tutup" tabIndex={-1} className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        ref={panel}
        tabIndex={-1}
        className={cn('absolute inset-y-0 flex w-full max-w-[26rem] flex-col bg-white text-ink outline-none', side === 'right' ? 'right-0' : 'left-0')}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
          <p className="caps">{title}</p>
          <button type="button" aria-label={`Tutup ${title.toLowerCase()}`} onClick={onClose} className="inline-flex size-11 items-center justify-center">
            <Icon name="close" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="shrink-0 border-t border-line px-5 py-5">{footer}</div>}
      </div>
    </div>
  );
}
