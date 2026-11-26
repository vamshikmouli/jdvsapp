import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import { can } from '@/lib/rbac/roles';
import { mintQuizLaunchUrl } from '@/lib/services/quizSso';

export const dynamic = 'force-dynamic';

// Opens in its own tab (nav item is newTab). Mints a one-time SSO token and
// hands straight off to the quiz app as a host — no second login.
// Gated on SETTINGS_MANAGE (admins) for now.
export default async function QuizLaunchPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/');
  if (!can(session, 'SETTINGS_MANAGE')) redirect('/admin/dashboard');

  const url = mintQuizLaunchUrl({ id: (session.user as any).id, name: session.user?.name });
  if (url) redirect(url);

  // Not configured (QUIZ_APP_URL / QUIZ_SSO_SECRET_JDV unset). Show a note
  // rather than bounce, since this opened in a fresh tab.
  return (
    <div className="mx-auto max-w-md px-6 py-16 text-center">
      <h1 className="text-lg font-semibold text-slate-800">Quiz isn’t set up yet</h1>
      <p className="mt-2 text-sm text-slate-500">
        The quiz app link and shared key aren’t configured on the server. Set
        <code className="mx-1 rounded bg-slate-100 px-1">QUIZ_APP_URL</code> and
        <code className="mx-1 rounded bg-slate-100 px-1">QUIZ_SSO_SECRET_JDV</code>, then reopen Quiz.
      </p>
    </div>
  );
}
