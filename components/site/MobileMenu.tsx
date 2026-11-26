'use client';

import React from 'react';
import { Icon } from '@/components/Icon';

/** Phone/tablet section menu for the public website header; closes after a tap. */
export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative lg:hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100">
        <Icon name={open ? 'X' : 'Menu'} size={22} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-0" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-10 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
            {items.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-purple-50">{n.label}</a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
