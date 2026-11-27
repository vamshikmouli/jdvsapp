'use client';

// Staff & parent sign-in as a popup over the public website. Opens from any
// `#login` link (header "Login", hero button, footer), and on its own when
// next-auth sends someone to "/" to sign in (?callbackUrl / ?error).
// In the installed app (PWA, display-mode: standalone) it is not a popup: the
// card shows inline as the whole screen (see .login-layer in globals.css).

import React from 'react';
import { Icon } from '@/components/Icon';
import { LoginCard } from '@/components/site/LoginCard';

export function LoginPopup({ logo, name }: { logo: string; name: string }) {
  const [open, setOpen] = React.useState(false);

  const close = React.useCallback(() => {
    setOpen(false);
    if (window.location.hash === '#login') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  React.useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (window.location.hash === '#login' || sp.has('callbackUrl') || sp.has('error') || sp.has('login')) setOpen(true);
    const onHash = () => { if (window.location.hash === '#login') setOpen(true); };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#login"]');
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  // While open on the website: lock page scroll, close on Esc.
  React.useEffect(() => {
    if (!open || window.matchMedia('(display-mode: standalone)').matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  return (
    <div id="login" className="login-layer" data-open={open ? '' : undefined}
      role="dialog" aria-modal={open} aria-label="Staff and parent login">
      <div aria-hidden className="login-chrome fixed inset-0 bg-purple-900/75 backdrop-blur-sm" onClick={close} />
      <div className="login-panel relative w-full max-w-sm">
        <div className="login-chrome mb-3 flex items-center justify-between gap-3 text-white">
          <div className="flex min-w-0 items-center gap-2.5">
            <img src={logo} alt="" className="h-10 w-10 flex-shrink-0" />
            <span className="truncate text-sm font-semibold">{name}</span>
          </div>
          <button type="button" onClick={close} aria-label="Close login"
            className="flex-shrink-0 rounded-full bg-white/10 p-2 text-white ring-1 ring-white/20 hover:bg-white/20">
            <Icon name="X" size={18} />
          </button>
        </div>
        <LoginCard />
        <p className="login-chrome mt-3 text-center text-xs text-purple-100/75">For school staff and parents of enrolled students.</p>
      </div>
    </div>
  );
}
