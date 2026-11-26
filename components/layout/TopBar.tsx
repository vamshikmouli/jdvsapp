'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Icon } from '@/components/Icon';
import { NotificationBell } from '@/components/layout/NotificationBell';
import { AddReminderButton } from '@/components/layout/AddReminderButton';
import { GlobalSearch } from '@/components/layout/GlobalSearch';
import { NetSpeed } from '@/components/layout/NetSpeed';

interface TopBarProps {
  title: string;
  subtitle?: string;
  showMenu?: boolean;
  onMenu?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface YearOpt { id: string; label: string; isActive: boolean }

// Whole-app academic-year switcher. Picking a year sets a session cookie that
// every server query reads (via getActiveYear), then reloads so all data follows.
function YearSwitcher() {
  const { data: session } = useSession();
  const canManage = (((session?.user as any)?.perms as string[]) || []).includes('SETTINGS_MANAGE');
  const [years, setYears] = useState<YearOpt[]>([]);
  const [current, setCurrent] = useState('');
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newId, setNewId] = useState('');
  const [err, setErr] = useState('');

  // Narrow screen? (option text can't change with CSS, so read the width.)
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setCompact(mq.matches);
    on(); mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);

  const loadYears = () => fetch('/api/years').then((r) => (r.ok ? r.json() : { years: [] })).then((d) => { setYears(d.years || []); setCurrent(d.currentId || ''); }).catch(() => {});
  useEffect(() => { loadYears(); }, []);

  const change = async (id: string) => {
    if (!id || id === current) return;
    setBusy(true);
    await fetch('/api/years', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ yearId: id }) }).catch(() => {});
    window.location.reload();
  };

  const createYear = async () => {
    const id = newId.trim();
    if (!/^\d{4}-\d{2}$/.test(id)) { setErr('Use YYYY-YY, e.g. 2025-26'); return; }
    setBusy(true); setErr('');
    try {
      const res = await fetch('/api/years', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'create', id, label: id }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Failed');
      await loadYears();
      setAdding(false); setNewId('');
    } catch (e) { setErr(e instanceof Error ? e.message : 'Failed'); }
    finally { setBusy(false); }
  };

  if (years.length === 0) return null;
  // Phones: a short label ("26-27 •") so the top bar fits and the ☰ menu button stays tappable.
  const short = (l: string) => l.replace(/^20(\d\d)[-–](\d\d)$/, '$1-$2'); // hyphen or en dash
  return (
    <div className="relative flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-md pl-1.5 sm:pl-2.5 pr-1 sm:pr-1.5 py-1 sm:py-1.5" title="Academic year — applies to the whole app">
      <Icon name="CalendarRange" size={16} className="hidden sm:block text-slate-400 flex-shrink-0" />
      <select value={current} disabled={busy} onChange={(e) => change(e.target.value)} aria-label="Academic year"
        className="bg-transparent border-0 outline-none text-[13px] sm:text-sm font-medium text-slate-800 pr-0.5 sm:pr-1 cursor-pointer disabled:opacity-50">
        {years.map((y) => <option key={y.id} value={y.id}>{compact ? short(y.label) : y.label}{y.isActive ? (compact ? ' •' : ' (current)') : ''}</option>)}
      </select>
      {canManage && (
        <button onClick={() => { setAdding((v) => !v); setErr(''); }} title="Add academic year"
          className="hidden sm:block ml-0.5 p-0.5 text-slate-400 hover:text-purple-600 rounded flex-shrink-0">
          <Icon name={adding ? 'X' : 'Plus'} size={15} />
        </button>
      )}
      {canManage && adding && (
        <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-slate-200 rounded-lg shadow-lg p-3 z-30">
          <div className="text-xs font-medium text-slate-600 mb-1.5">New academic year</div>
          <input autoFocus value={newId} disabled={busy}
            onChange={(e) => setNewId(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') createYear(); }}
            placeholder="2025-26"
            className="w-full px-2 py-1.5 rounded-md border border-slate-200 text-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20" />
          {err && <div className="text-xs text-red-600 mt-1">{err}</div>}
          <div className="flex justify-end gap-2 mt-2">
            <button onClick={() => { setAdding(false); setNewId(''); setErr(''); }} className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1">Cancel</button>
            <button onClick={createYear} disabled={busy} className="text-xs font-medium text-white bg-purple-500 hover:bg-purple-600 disabled:opacity-50 rounded-md px-3 py-1">{busy ? 'Adding…' : 'Add year'}</button>
          </div>
          <div className="text-[10px] text-slate-400 mt-2">Added blank (no fees, not made current). Set fees in Fees → Fee setup; switch to it from this dropdown.</div>
        </div>
      )}
    </div>
  );
}

export function TopBar({ title, subtitle, onMenu, collapsed = false, onToggleCollapse }: TopBarProps) {
  const { data: session } = useSession();
  const isParent = !!(session?.user as any)?.isParent;
  return (
    <header className={`fixed left-0 right-0 top-0 h-14 bg-white border-b border-slate-200 flex items-center justify-between gap-2 px-2 sm:px-6 lg:px-8 z-20 transition-all duration-200 ${collapsed ? 'lg:left-16' : 'lg:left-60'}`}>
      {/* min-w keeps room for the ☰ button, so nothing on the right can ever cover it. */}
      <div className="flex items-center gap-2 min-w-[40px] lg:min-w-0 overflow-hidden">
        {/* Hamburger — mobile/tablet only */}
        <button onClick={onMenu} aria-label="Open menu" className="lg:hidden p-2 hover:bg-slate-100 rounded-md flex-shrink-0">
          <Icon name="Menu" size={20} />
        </button>
        {/* Collapse toggle — desktop only */}
        {onToggleCollapse && (
          <button onClick={onToggleCollapse} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="hidden lg:flex p-2 -ml-2 hover:bg-slate-100 rounded-md flex-shrink-0 text-slate-500">
            <Icon name={collapsed ? 'PanelLeftOpen' : 'PanelLeftClose'} size={20} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="font-semibold text-slate-900 truncate">{title}</h1>
          {subtitle && <p className="text-xs text-slate-500 truncate">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-0 sm:gap-3 flex-shrink-0">
        <YearSwitcher />

        <GlobalSearch />

        <NetSpeed />

        <AddReminderButton />

        <NotificationBell />

        {/* School website — "/" sends signed-in users to their dashboard; ?site=1 shows the site. */}
        <a href="/?site=1" target="_blank" rel="noopener" title="School website" aria-label="School website"
          className="p-1.5 sm:p-2 rounded-md text-slate-500 hover:text-purple-600 hover:bg-slate-100 transition-colors">
          <Icon name="Globe" size={20} />
        </a>

        {isParent && (
          <a href="/parent" className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md px-2.5 py-1.5 transition-colors" title="Switch to the Parent app">
            <Icon name="Smartphone" size={16} />
            <span className="hidden sm:inline">Parent app</span>
          </a>
        )}
      </div>
    </header>
  );
}
