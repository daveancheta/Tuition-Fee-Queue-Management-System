import { useMemo, useState } from 'react';
import type { CrudLogEntry } from '../../data/types';
import { button, panel } from '../../lib/styles';

type HistoryRow = CrudLogEntry & { userName: string; role: string; action: string; ticket: string; counter: string };
const actionStyle: Record<string, string> = {
  'Ticket Generated': 'bg-brand-wash text-brand', 'Ticket Called': 'bg-blue-50 text-blue-700',
  Completed: 'bg-completed-wash text-completed', Skipped: 'bg-priority-wash text-priority',
  Cancelled: 'bg-cancelled-wash text-cancelled', 'Cashier Assigned': 'bg-amber-50 text-amber-700',
};

function asHistoryRow(entry: CrudLogEntry): HistoryRow {
  const userName = entry.actor.replace(/\s*\((Admin|Cashier)\)$/, '');
  const role = entry.actor.includes('(Cashier)') ? 'Cashier' : 'Admin';
  const detail = entry.details;
  let action = entry.operation === 'Create' ? 'Created' : entry.operation === 'Read' ? 'Viewed' : entry.operation === 'Delete' ? 'Deleted' : 'Updated';
  if (entry.entity === 'Queue ticket') {
    if (detail.startsWith('Status changed to Now Serving') || detail.startsWith('Called')) action = 'Ticket Called';
    else if (detail.toLowerCase().includes('completed')) action = 'Completed';
    else if (detail.toLowerCase().includes('skipped')) action = 'Skipped';
    else if (detail.toLowerCase().includes('cancel')) action = 'Cancelled';
    else if (detail.includes('Recall')) action = 'Ticket Recalled';
    else if (entry.operation === 'Create') action = 'Ticket Generated';
  } else if (entry.entity === 'Counter' && detail.toLowerCase().includes('assigned')) action = 'Cashier Assigned';
  else if (entry.entity === 'Counter' && detail.startsWith('Started serving')) action = 'Ticket Called';
  else if (entry.entity === 'Counter' && detail.startsWith('Added')) action = 'Counter Added';
  const ticket = entry.entity === 'Queue ticket' && /^\w-\d+/.test(entry.record) ? entry.record : '—';
  const counterMatch = detail.match(/(?:at |to |from |Counter )(?:Counter )?(\d+)/i);
  const counter = entry.entity === 'Counter' ? `Counter ${entry.record}` : counterMatch ? `Counter ${counterMatch[1]}` : '—';
  return { ...entry, userName, role, action, ticket, counter };
}

export default function HistoryLogsView({ entries }: { entries: CrudLogEntry[] }) {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('All');
  const [action, setAction] = useState('All');
  const [date, setDate] = useState('');
  const [page, setPage] = useState(1);
  const rows = useMemo(() => entries.map(asHistoryRow).filter(row => (role === 'All' || row.role === role) && (action === 'All' || row.action === action) && (!date || row.timestamp.slice(0, 10) === date) && `${row.userName} ${row.ticket} ${row.counter} ${row.action} ${row.details}`.toLowerCase().includes(search.trim().toLowerCase())), [entries, role, action, date, search]);
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const firstPage = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const pageNumbers = Array.from({ length: Math.min(5, pageCount) }, (_, index) => firstPage + index);
  const visible = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const actions = ['All', ...Array.from(new Set(entries.map(asHistoryRow).map(row => row.action)))];
  const field = `${button} w-full justify-between border border-line bg-surface-raised text-sm font-normal`;
  return <section className={`${panel} overflow-hidden`}>
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5">
      <div><h2 className="font-semibold">Activity records</h2><p className="mt-1 text-sm text-ink-muted">All administrative and cashier activity is shown.</p></div>
      <label className="relative w-full sm:w-64"><span className="sr-only">Search activity logs</span><span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">⌕</span><input value={search} onChange={event => { setSearch(event.target.value); setPage(1); }} placeholder="Search user, ticket, or details…" className="min-h-11 w-full rounded-md border border-line bg-surface-raised pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-focus"/></label>
    </div>
    <div className="grid gap-3 border-b border-line px-5 pb-4 sm:grid-cols-3">
      <label className="text-xs text-ink-muted">Role<select value={role} onChange={event => { setRole(event.target.value); setPage(1); }} className={`${field} mt-1`}><option>All</option><option>Admin</option><option>Cashier</option></select></label>
      <label className="text-xs text-ink-muted">Action<select value={action} onChange={event => { setAction(event.target.value); setPage(1); }} className={`${field} mt-1`}>{actions.map(item => <option key={item}>{item}</option>)}</select></label>
      <label className="text-xs text-ink-muted">Date<input type="date" value={date} onChange={event => { setDate(event.target.value); setPage(1); }} className={`${field} mt-1`}/></label>
    </div>
    <div className="overflow-x-auto"><table className="w-full min-w-[920px] text-left text-sm"><thead className="bg-surface-raised text-xs text-ink-muted"><tr><th className="px-3 py-3 font-medium">Date and Time</th><th className="px-3 py-3 font-medium">User</th><th className="px-3 py-3 font-medium">Role</th><th className="px-3 py-3 font-medium">Action</th><th className="px-3 py-3 font-medium">Ticket No.</th><th className="px-3 py-3 font-medium">Counter</th><th className="px-3 py-3 font-medium">Details</th></tr></thead><tbody className="divide-y divide-line">{visible.map(row => <tr key={row.id} className="align-middle"><td className="whitespace-nowrap px-3 py-3.5"><span className="block">{new Date(row.timestamp).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</span><span className="mt-0.5 block text-xs text-ink-muted">{new Date(row.timestamp).toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span></td><td className="whitespace-nowrap px-3 py-3.5">{row.userName}</td><td className="px-3 py-3.5"><span className="rounded-full bg-brand-wash px-2.5 py-1 text-[11px] font-semibold text-brand">{row.role}</span></td><td className="px-3 py-3.5"><span className={`whitespace-nowrap rounded-sm px-2 py-1 text-[11px] font-semibold ${actionStyle[row.action] || 'bg-surface-inset text-ink-muted'}`}>{row.action}</span>{row.result === 'Blocked' && <span className="ml-1 text-[11px] text-cancelled">Blocked</span>}</td><td className="whitespace-nowrap px-3 py-3.5 font-semibold text-brand">{row.ticket}</td><td className="whitespace-nowrap px-3 py-3.5 text-ink-muted">{row.counter}</td><td className="min-w-64 px-3 py-3.5 text-ink-muted">{row.details}</td></tr>)}</tbody></table></div>
    {!visible.length && <div className="px-6 py-12 text-center text-sm text-ink-muted">{entries.length ? 'No activity matches these filters.' : 'Activity will appear here as staff manage tickets, counters, and settings.'}</div>}
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3 text-xs text-ink-muted"><span>Showing {rows.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, rows.length)} of {rows.length} logs</span><div className="flex items-center gap-1"><button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className={`${button} min-h-9 border border-line px-3 text-xs disabled:opacity-40`}>Previous</button>{pageNumbers.map(pageNumber => <button type="button" key={pageNumber} aria-current={currentPage === pageNumber ? 'page' : undefined} onClick={() => setPage(pageNumber)} className={`${button} min-h-9 min-w-9 border px-3 text-xs ${currentPage === pageNumber ? 'border-brand bg-brand text-white' : 'border-line'}`}>{pageNumber}</button>)}<button type="button" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} className={`${button} min-h-9 border border-line px-3 text-xs disabled:opacity-40`}>Next</button></div></div>
  </section>;
}
