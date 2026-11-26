'use client';

import React from 'react';
import { Icon } from '@/components/Icon';

export interface GalleryPhoto { thumb: string; full: string; alt: string; caption: string; group: string }

const FIRST = 12;  // photos shown before "Show more"
const STEP = 24;   // photos added per "Show more"

/**
 * "Life at Jnana Deepika" gallery on the public home page: event filter chips, a
 * "Show more" button, and a full-screen viewer (tap a photo; swipe / arrow keys / Esc).
 */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  // Chips: "All", then each event group, biggest first.
  const events = React.useMemo(() => {
    const count = new Map<string, number>();
    for (const p of photos) count.set(p.group, (count.get(p.group) || 0) + 1);
    return ['All', ...Array.from(count.keys()).sort((a, b) => (count.get(b) || 0) - (count.get(a) || 0))];
  }, [photos]);
  const [event, setEvent] = React.useState('All');
  const [shown, setShown] = React.useState(FIRST);
  const [open, setOpen] = React.useState<number | null>(null);

  const list = React.useMemo(() => (event === 'All' ? photos : photos.filter((p) => p.group === event)), [photos, event]);
  const visible = list.slice(0, shown);

  const pick = (e: string) => { setEvent(e); setShown(FIRST); };
  const close = React.useCallback(() => setOpen(null), []);
  const step = React.useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  // Keyboard + no page scroll behind the viewer.
  React.useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  // Swipe left/right on phones.
  const touchX = React.useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const current = open !== null ? list[open] : null;

  return (
    <div>
      {/* Event filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {events.map((e) => {
          const n = e === 'All' ? photos.length : photos.filter((p) => p.group === e).length;
          return (
            <button key={e} type="button" onClick={() => pick(e)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${event === e ? 'bg-purple-700 text-white shadow-sm' : 'bg-purple-50 text-purple-800 hover:bg-purple-100'}`}>
              {e} <span className={event === e ? 'text-purple-200' : 'text-purple-400'}>{n}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {visible.map((p, i) => (
          <button key={p.thumb} type="button" onClick={() => setOpen(i)}
            className="group relative overflow-hidden rounded-2xl bg-purple-50 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-300">
            <img src={p.thumb} alt={p.alt} width={480} height={320} loading="lazy"
              className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-7 text-xs font-semibold text-white sm:text-sm">{p.caption}</span>
            <span className="absolute right-2 top-2 rounded-full bg-black/40 p-1.5 text-white opacity-0 transition group-hover:opacity-100">
              <Icon name="Maximize2" size={14} />
            </span>
          </button>
        ))}
      </div>

      {shown < list.length && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setShown((s) => s + STEP)}
            className="inline-flex items-center gap-2 rounded-full bg-purple-700 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-purple-800">
            <Icon name="Images" size={18} /> Show more photos <span className="text-purple-200">({list.length - shown} more)</span>
          </button>
        </div>
      )}

      {/* Full-screen viewer */}
      {current && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.alt}
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white"
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="flex items-center justify-between px-4 py-3">
            <div className="text-sm">
              <span className="font-semibold">{current.caption}</span>
              <span className="ml-2 text-white/60">{open + 1} / {list.length}</span>
            </div>
            <button type="button" onClick={close} aria-label="Close" className="rounded-full p-2 hover:bg-white/10">
              <Icon name="X" size={24} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6" onClick={close}>
            <img key={current.full} src={current.full} alt={current.alt} onClick={(e) => e.stopPropagation()}
              className="max-h-full max-w-full rounded-lg object-contain" />
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:left-4">
              <Icon name="ChevronLeft" size={26} />
            </button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:right-4">
              <Icon name="ChevronRight" size={26} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
