'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from 'next-auth/react';
import { Icon } from '@/components/Icon';
import { homeForSurface } from '@/components/site/LoginCard';

/**
 * Already signed in? Skip the website and go straight to the user's home screen —
 * unless they asked for the website itself (`/?site=1`, the in-app "School website"
 * link), since a signed-in session otherwise never lets them see it.
 */
export function SessionRedirect() {
  const router = useRouter();
  React.useEffect(() => {
    if (new URLSearchParams(window.location.search).has('site')) return;
    getSession()
      .then((session) => {
        if (session?.user) router.replace(homeForSurface((session.user as any)?.surface as string | undefined, (session.user as any)?.roleKey as string | undefined));
      })
      .catch(() => {});
  }, [router]);
  return null;
}

/** Signed-in user's home link (or null when signed out) — for the website's header and hero. */
export function useSignedInHome(): { href: string; name: string } | null {
  const [home, setHome] = React.useState<{ href: string; name: string } | null>(null);
  React.useEffect(() => {
    getSession()
      .then((s) => {
        if (s?.user) setHome({ href: homeForSurface((s.user as any)?.surface, (s.user as any)?.roleKey), name: (s.user as any)?.name || '' });
      })
      .catch(() => {});
  }, []);
  return home;
}

/** Header button: "Login" when signed out, "My dashboard" when already signed in. */
export function HeaderAuthButton({ loginHref = '#login' }: { loginHref?: string }) {
  const home = useSignedInHome();
  const cls = 'inline-flex items-center gap-1.5 rounded-full bg-purple-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-800 min-[380px]:px-4';
  return home ? (
    <a href={home.href} aria-label="My dashboard" className={cls}>
      <Icon name="LayoutDashboard" size={16} /> <span className="hidden min-[380px]:inline">My dashboard</span>
    </a>
  ) : (
    <a href={loginHref} aria-label="Login" className={cls}>
      <Icon name="LogIn" size={16} /> <span className="hidden min-[380px]:inline">Login</span>
    </a>
  );
}
