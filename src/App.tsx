import { useEffect, useRef, useState } from 'react';
import type { Counter, CrudLogEntry, CrudOperation, IconName, Role, Ticket, TicketRecord, TicketStatus } from './data/types';
import { hourly, initialCounters, initialRecords, initialTickets, transactions } from './data/seed';
import LoginScreen from './features/login/LoginScreen';
import QueueDisplayView from './features/queue-display/QueueDisplayView';
import QueueListView from './features/queue-list/QueueListView';
import RecommendationsView from './features/recommendations/RecommendationsView';
import SettingsView from './features/settings/SettingsView';
import CounterManagementView from './features/counter-management/CounterManagementView';
import MyCounterView from './features/my-counter/MyCounterView';
import SelfServiceKioskView from './features/self-service-kiosk/SelfServiceKioskView';
import DashboardView from './features/dashboard/DashboardView';
import PriorityCounterView from './features/priority-counter/PriorityCounterView';
import HistoryLogsView from './features/crud-logs/HistoryLogsView';
import Icon from './components/ui/Icon';
import Sidebar from './components/ui/Sidebar';
import CounterCard from './components/ui/CounterCard';
import { button, panel } from './lib/styles';
import { formatTime } from './lib/formatters';
import { speakAnnouncement } from './lib/speech';

const peakWait = Math.max(...hourly);
const peakIndex = hourly.indexOf(peakWait);
const waitY = (minutes: number) => 215 - (minutes / peakWait) * 150;
const servedBase = transactions.reduce((sum, item) => sum + item.count, 0);
const queueStorageKey = 'ntc-queue-state';
const announcementStorageKey = 'ntc-voice-announcements';
const announcementRepeatsStorageKey = 'ntc-voice-announcement-repeats';
function readQueueState() {
  try {
    const saved = localStorage.getItem(queueStorageKey);
    if (!saved) return null;
    const value = JSON.parse(saved) as { tickets?: Ticket[]; counters?: Counter[] };
    return Array.isArray(value.tickets) && Array.isArray(value.counters) ? value : null;
  } catch { return null; }
}
const adminNavigation: { name: string; icon: IconName }[] = [
  { name: 'Dashboard', icon: 'grid' }, { name: 'Queue Display', icon: 'screen' },
  { name: 'Counter Management', icon: 'users' }, { name: 'Priority Counter', icon: 'school' },
  { name: 'Queue List', icon: 'menu' }, { name: 'Self-Service Kiosk', icon: 'screen' },
  { name: 'History Logs', icon: 'history' }, { name: 'Recommendations', icon: 'activity' }, { name: 'Settings', icon: 'help' },
];
const cashierNavigation: { name: string; icon: IconName }[] = [{ name: 'My Counter', icon: 'screen' }, { name: 'Queue List', icon: 'menu' }];

function App() {
  const [user, setUser] = useState<{ name: string; role: Role; counterId?: number } | null>(null);
  const [expired, setExpired] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try { return localStorage.getItem(announcementStorageKey) !== 'false'; } catch { return true; }
  });
  const [announcementRepeats, setAnnouncementRepeats] = useState(() => {
    try { const count = Number(localStorage.getItem(announcementRepeatsStorageKey)); return Number.isInteger(count) && count >= 1 && count <= 5 ? count : 1; } catch { return 1; }
  });
  const [view, setView] = useState('Dashboard');
  const [now, setNow] = useState(new Date());
  const [initialQueue] = useState(readQueueState);
  const [tickets, setTickets] = useState(initialQueue?.tickets ?? initialTickets);
  const [counters, setCounters] = useState(initialQueue?.counters ?? initialCounters);
  const [servingSince, setServingSince] = useState<Record<number, number>>(() => Object.fromEntries(initialCounters.filter(counter => counter.number).map(counter => [counter.id, Date.now()])));
  const [served, setServed] = useState(servedBase);
  const [period, setPeriod] = useState('Today');
  const [levelFilter, setLevelFilter] = useState('All levels');
  const [student, setStudent] = useState('');
  const [level, setLevel] = useState('College');
  const [transaction, setTransaction] = useState('Tuition Payment');
  const [otherTransaction, setOtherTransaction] = useState('');
  const [priority, setPriority] = useState(false);
  const [kioskStep, setKioskStep] = useState(0);
  const [receipt, setReceipt] = useState<Ticket | null>(null);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [calledTicket, setCalledTicket] = useState('');
  const [priorityLog, setPriorityLog] = useState<{ message: string; time: string }[]>([]);
  const [records, setRecords] = useState(initialRecords);
  const [crudLogs, setCrudLogs] = useState<CrudLogEntry[]>(() => {
    try { const saved = localStorage.getItem('ntc-crud-logs'); return saved ? JSON.parse(saved) as CrudLogEntry[] : []; } catch { return []; }
  });
  const [queueSearch, setQueueSearch] = useState('');
  const [queueStatus, setQueueStatus] = useState('All');
  const [queuePage, setQueuePage] = useState(1);
  const [queueSort, setQueueSort] = useState<{ key: 'number' | 'name' | 'student' | 'level' | 'transaction' | 'time' | 'status'; direction: 'ascending' | 'descending' }>({ key: 'time', direction: 'ascending' });
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => {
    try { localStorage.setItem(queueStorageKey, JSON.stringify({ tickets, counters })); } catch { /* Queue stays available for this visit if storage is unavailable. */ }
  }, [tickets, counters]);
  useEffect(() => {
    try { localStorage.setItem(announcementStorageKey, String(soundEnabled)); } catch { /* Preference stays available for this visit if storage is unavailable. */ }
  }, [soundEnabled]);
  useEffect(() => {
    try { localStorage.setItem(announcementRepeatsStorageKey, String(announcementRepeats)); } catch { /* Preference stays available for this visit if storage is unavailable. */ }
  }, [announcementRepeats]);
  useEffect(() => {
    const syncPreference = (event: StorageEvent) => {
      if (event.key === announcementStorageKey && event.newValue !== null) setSoundEnabled(event.newValue !== 'false');
      if (event.key === announcementRepeatsStorageKey && event.newValue !== null) {
        const count = Number(event.newValue);
        if (Number.isInteger(count) && count >= 1 && count <= 5) setAnnouncementRepeats(count);
      }
    };
    window.addEventListener('storage', syncPreference);
    return () => window.removeEventListener('storage', syncPreference);
  }, []);
  useEffect(() => {
    const syncQueue = () => {
      const saved = readQueueState();
      if (!saved) return;
      setTickets(current => JSON.stringify(current) === JSON.stringify(saved.tickets) ? current : saved.tickets!);
      setCounters(current => JSON.stringify(current) === JSON.stringify(saved.counters) ? current : saved.counters!);
    };
    const timer = window.setInterval(syncQueue, 1000);
    window.addEventListener('storage', syncQueue);
    return () => { window.clearInterval(timer); window.removeEventListener('storage', syncQueue); };
  }, []);
  useEffect(() => { try { localStorage.setItem('ntc-crud-logs', JSON.stringify(crudLogs)); } catch { /* Logs remain available for this visit if browser storage is unavailable. */ } }, [crudLogs]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 5000); return () => clearTimeout(timer); }, [notice]);
  useEffect(() => {
    if (view !== 'Self-Service Kiosk') return;
    let timer = window.setTimeout(resetKiosk, 120000);
    const refresh = () => { window.clearTimeout(timer); timer = window.setTimeout(resetKiosk, 120000); };
    function resetKiosk() { setStudent(''); setLevel('College'); setTransaction('Tuition Payment'); setOtherTransaction(''); setPriority(false); setKioskStep(0); setReceipt(null); }
    window.addEventListener('pointerdown', refresh);
    window.addEventListener('keydown', refresh);
    return () => { window.clearTimeout(timer); window.removeEventListener('pointerdown', refresh); window.removeEventListener('keydown', refresh); };
  }, [view, receipt]);
  useEffect(() => {
    if (user?.role !== 'Cashier') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key.toLowerCase() !== 'n' || event.altKey || event.ctrlKey || event.metaKey || target?.matches('input, textarea, select, button, [contenteditable="true"]')) return;
      event.preventDefault();
      const ownCounter = counters.find(counter => counter.id === user.counterId);
      if (ownCounter) callNext(ownCounter.id);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [user, counters, tickets]);
  const time = formatTime(now);
  const filtered = tickets.filter(t => levelFilter === 'All levels' || t.level === levelFilter);
  const factor = period === 'This week' ? 5 : period === 'This month' ? 21 : 1;
  const activeCounters = counters.filter(c => c.status === 'Active');
  const cashierCounter = counters.find(counter => counter.id === user?.counterId) ?? counters[0];
  const priorityCounters = counters.filter(c => c.priority);
  const priorityTickets = tickets.filter(t => t.priority);
  const utilization = activeCounters.length ? Math.round(activeCounters.reduce((sum, c) => sum + c.utilization, 0) / activeCounters.length) : 0;
  const queueRows = records.map(record => ({
    ...record,
    status: counters.some(c => c.number === record.number) ? 'Now Serving' as TicketStatus
      : tickets.some(t => t.number === record.number) ? 'Waiting' as TicketStatus : record.status,
  }));
  const searchedRows = queueRows.filter(row => [row.number, row.name, row.student, row.level, row.transaction, row.priority ? 'Priority' : 'Regular'].join(' ').toLowerCase().includes(queueSearch.trim().toLowerCase()));
  const visibleRows = searchedRows.filter(row => queueStatus === 'All' || row.status === queueStatus).sort((a, b) => {
    const result = String(a[queueSort.key]).localeCompare(String(b[queueSort.key]), undefined, { numeric: true });
    return queueSort.direction === 'ascending' ? result : -result;
  });
  const pageCount = Math.max(1, Math.ceil(visibleRows.length / 5));
  const currentPage = Math.min(queuePage, pageCount);
  function logCrud(operation: CrudOperation, entity: string, record: string, details: string, result: CrudLogEntry['result'] = 'Success', actor = user ? `${user.name} (${user.role})` : 'System') {
    const entry: CrudLogEntry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, timestamp: new Date().toISOString(), operation, entity, record, result, actor, details };
    setCrudLogs(current => [entry, ...current].slice(0, 1000));
  }
  function archiveTicket(number: string, status: TicketStatus) {
    setRecords(current => current.map(r => r.number === number ? { ...r, status } : r));
  }
  function flashCalledTicket(number: string) {
    setCalledTicket(number);
    window.setTimeout(() => setCalledTicket(current => current === number ? '' : current), 1200);
  }
  function ticketAction(record: TicketRecord, action: 'Call' | 'Skip' | 'Cancel') {
    if (user?.role === 'Cashier' && record.priority !== counters.find(counter => counter.id === user.counterId)?.priority) {
      setNotice('You can only manage tickets in your assigned counter lane.');
      return;
    }
    if (action === 'Call') {
      const serving = counters.find(c => c.number === record.number);
      if (serving) { logCrud('Read', 'Queue ticket', record.number, `Recall requested at Counter ${serving.id}.`); setNotice(`${record.number}, please proceed to Counter ${serving.id}.`); return; }
      const matching = activeCounters.filter(c => c.priority === record.priority && (user?.role !== 'Cashier' || c.id === user.counterId));
      const counter = matching.find(c => !c.number) || matching[0];
      if (!counter) { logCrud('Update', 'Queue ticket', record.number, 'Could not call ticket because no active counter is available.', 'Blocked'); setNotice('Open a counter for this lane before calling a student.'); return; }
      if (counter.number) {
        archiveTicket(counter.number, 'Completed');
        logCrud('Update', 'Queue ticket', counter.number, `Task completed at Counter ${counter.id}.`);
        setServed(s => s + 1);
      }
      setCounters(current => current.map(c => c.id === counter.id ? { ...c, number: record.number, transaction: record.transaction, priorityType: record.priorityType || 'Priority Student', served: c.served + (c.number ? 1 : 0) } : c));
      setServingSince(current => ({ ...current, [counter.id]: Date.now() }));
      flashCalledTicket(record.number);
      setTickets(current => current.filter(t => t.number !== record.number));
      archiveTicket(record.number, 'Now Serving');
      logCrud('Update', 'Queue ticket', record.number, `Status changed to Now Serving at Counter ${counter.id}.`);
      logCrud('Update', 'Counter', String(counter.id), `Started serving ticket ${record.number}.`);
      setNotice(`${record.number}, please proceed to Counter ${counter.id}.`);
      return;
    }
    setTickets(current => current.filter(t => t.number !== record.number));
    setCounters(current => current.map(c => c.number === record.number ? { ...c, number: '', transaction: '', priorityType: '' } : c));
    archiveTicket(record.number, action === 'Skip' ? 'Skipped' : 'Cancelled');
    logCrud(action === 'Cancel' ? 'Delete' : 'Update', 'Queue ticket', record.number, action === 'Cancel' ? 'Removed from the active queue; retained in records.' : 'Marked as skipped and removed from the active queue.');
    setNotice(`${record.number} ${action === 'Skip' ? 'skipped. You can call this ticket again from the Skipped tab.' : 'cancelled and removed from the active queue.'}`);
  }
  function logPriority(message: string) {
    setPriorityLog(log => [{ message, time: new Date().toLocaleTimeString('en-PH') }, ...log].slice(0, 6));
    setNotice(message);
  }
  function completeCounter(id: number) {
    const counter = counters.find(c => c.id === id);
    if (!counter?.number) return;
    logCrud('Update', 'Queue ticket', counter.number, `Task completed at Counter ${id}.`);
    logCrud('Update', 'Counter', String(id), `Cleared completed ticket ${counter.number}.`);
    archiveTicket(counter.number, 'Completed');
    setCounters(current => current.map(c => c.id === id ? { ...c, number: '', transaction: '', priorityType: '', served: c.served + 1 } : c));
    setServingSince(current => { const next = { ...current }; delete next[id]; return next; });
    setServed(s => s + 1);
    logPriority(`${counter.number} completed at Counter ${id}.`);
  }
  function toggleCounter(id: number) {
    const counter = counters.find(c => c.id === id)!;
    if (counter.status === 'Active' && counter.number) { logCrud('Update', 'Counter', String(id), 'Could not close while a ticket is in service.', 'Blocked'); setNotice('Complete the current ticket before closing this counter.'); return; }
    if (!counter.name) { logCrud('Update', 'Counter', String(id), 'Could not open counter because no cashier is assigned.', 'Blocked'); setNotice('Assign a cashier before opening this counter.'); return; }
    if (counter.status !== 'Active' && counters.some(c => c.id !== id && c.name === counter.name && c.status === 'Active')) { logCrud('Update', 'Counter', String(id), 'Could not open because this cashier is active at another counter.', 'Blocked'); setNotice('This cashier is already serving at another counter.'); return; }
    logCrud('Update', 'Counter', String(id), `${counter.status === 'Active' ? 'Closed' : 'Opened'} the counter.`);
    setCounters(current => current.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Offline' : 'Active', utilization: c.status === 'Active' ? 0 : 95 } : c));
  }
  function callNext(id: number) {
    const counter = counters.find(c => c.id === id);
    if (!counter || (user?.role === 'Cashier' && id !== user.counterId)) { setNotice('You can only serve tickets at your assigned counter.'); return; }
    if (counter.status !== 'Active') { logCrud('Update', 'Counter', String(id), 'Could not call next because the counter is not active.', 'Blocked'); setNotice('Open this counter before calling a student.'); return; }
    const next = tickets.find(t => counter.priority ? t.priority : !t.priority);
    if (!next) { logCrud('Read', 'Queue ticket', counter.priority ? 'Priority lane' : 'Regular lane', 'Checked for the next waiting ticket; queue is empty.'); setNotice('No students waiting for this lane.'); return; }
    if (counter.number) {
      archiveTicket(counter.number, 'Completed');
      logCrud('Update', 'Queue ticket', counter.number, `Task completed at Counter ${id}.`);
    }
    archiveTicket(next.number, 'Now Serving');
    setCounters(current => current.map(c => c.id === id ? { ...c, number: next.number, transaction: next.transaction, priorityType: next.priorityType || 'Priority Student', served: c.served + (c.number ? 1 : 0) } : c));
    setServingSince(current => ({ ...current, [id]: Date.now() }));
    flashCalledTicket(next.number);
    setTickets(current => current.filter(t => t.number !== next.number));
    logCrud('Update', 'Queue ticket', next.number, `Status changed to Now Serving at Counter ${id}.`);
    logCrud('Update', 'Counter', String(id), `Started serving ticket ${next.number}.`);
    if (counter.number) setServed(s => s + 1);
    if (counter.priority) logPriority(`${next.number}, please proceed to Counter ${id}.`);
    else setNotice(`${next.number}, please proceed to Counter ${id}.`);
  }
  function skipPriority(id: number) {
    const priorityCounter = counters.find(c => c.id === id && c.priority);
    if (!priorityCounter?.number) return;
    const skipped: Ticket = records.find(r => r.number === priorityCounter.number) || { number: priorityCounter.number, student: 'Returning student', level: 'College', transaction: priorityCounter.transaction, priority: true, priorityType: priorityCounter.priorityType, time };
    archiveTicket(priorityCounter.number, 'Waiting');
    setTickets(current => [...current, skipped]);
    setCounters(current => current.map(c => c.id === id ? { ...c, number: '', transaction: '', priorityType: '' } : c));
    logCrud('Update', 'Queue ticket', skipped.number, 'Skipped and moved to the end of the priority queue.');
    logCrud('Update', 'Counter', String(priorityCounter.id), `Cleared skipped ticket ${skipped.number}.`);
    logPriority(`${skipped.number} skipped and moved to the end of the priority queue.`);
  }
  function addCounter() {
    const id = Math.max(...counters.map(c => c.id)) + 1;
    setCounters(current => [...current, { id, number: '', name: '', transaction: '', priority: false, status: 'Offline', served: 0, average: 0, utilization: 0, priorityType: '' }]);
    logCrud('Create', 'Counter', String(id), 'Added a new counter.');
    setNotice(`Counter ${id} added. Assign a cashier to get started.`);
  }
  function setPriorityCounter(id: number) {
    const counter = counters.find(c => c.id === id);
    if (!counter || counter.number) return;
    const isPriority = !counter.priority;
    setCounters(current => current.map(c => c.id === id ? { ...c, priority: isPriority } : c));
    logCrud('Update', 'Counter', String(id), `Set the counter to the ${isPriority ? 'priority' : 'regular'} service lane.`);
    setNotice(`Counter ${id} is now a ${isPriority ? 'priority' : 'regular'} counter.`);
  }
  function generateTicket(e: React.FormEvent) {
    e.preventDefault();
    const allNumbers = records.map(r => r.number);
    const max = Math.max(0, ...allNumbers.filter(n => n.startsWith(priority ? 'P' : 'R')).map(n => Number(n.slice(2))));
    const ticket = { number: `${priority ? 'P' : 'R'}-${String(max + 1).padStart(3, '0')}`, student, level, transaction: transaction === 'Other' && otherTransaction.trim() ? `Other: ${otherTransaction.trim()}` : transaction, priority, time };
    setTickets(t => [...t, ticket]); setReceipt(ticket);
    setRecords(current => [...current, { ...ticket, name: 'Walk-in student', status: 'Waiting' }]);
    logCrud('Create', 'Queue ticket', ticket.number, `${ticket.level}; ${ticket.transaction}.`, 'Success', 'Self-Service Kiosk');
  }
  function exportReport() {
    const csv = ['Ticket,Student ID,Level,Transaction,Priority,Time', ...filtered.map(t => [t.number, t.student, t.level, t.transaction, t.priority, t.time].join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a'); link.href = url; link.download = 'ntc-queue-report.csv'; link.click(); URL.revokeObjectURL(url);
    logCrud('Read', 'Queue report', 'CSV export', 'Exported the current queue report.');
    setNotice('Queue report downloaded.');
  }
  function exportHistoryLogs() {
    const csv = ['Date and Time,User,Role,Action,Ticket No.,Counter,Details', ...crudLogs.map(entry => {
      const userName = entry.actor.replace(/\s*\((Admin|Cashier)\)$/, '');
      const action = entry.entity === 'Queue ticket' && entry.operation === 'Create' ? 'Ticket Generated' : entry.entity === 'Queue ticket' && entry.details.toLowerCase().includes('now serving') ? 'Ticket Called' : entry.entity === 'Queue ticket' && entry.details.toLowerCase().includes('completed') ? 'Completed' : entry.entity === 'Queue ticket' && entry.details.toLowerCase().includes('skipped') ? 'Skipped' : entry.entity === 'Counter' && entry.details.toLowerCase().includes('assigned') ? 'Cashier Assigned' : entry.operation;
      const counter = entry.entity === 'Counter' ? `Counter ${entry.record}` : entry.details.match(/(?:at |to |from |Counter )(?:Counter )?(\d+)/i)?.[1] ? `Counter ${entry.details.match(/(?:at |to |from |Counter )(?:Counter )?(\d+)/i)?.[1]}` : '—';
      return [entry.timestamp, userName, entry.actor.includes('(Cashier)') ? 'Cashier' : 'Admin', action, entry.entity === 'Queue ticket' && /^\w-\d+/.test(entry.record) ? entry.record : '—', counter, entry.details].map(value => `"${String(value).replaceAll('"', '""')}"`).join(',');
    })].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a'); link.href = url; link.download = 'ntc-history-logs.csv'; link.click(); URL.revokeObjectURL(url);
    setNotice('History logs exported.');
  }
  function openPriorityRecall(id: number) {
    const counter = counters.find(c => c.id === id && c.priority);
    if (!counter?.number) return;
    logCrud('Update', 'Queue ticket', counter.number, `Recall announcement sent from Priority Counter ${id}.`);
    logPriority(`${counter.number}, please proceed to Priority Counter ${id}. Recalled.`);
  }
  const navigate = (name: string) => {
    const allowed = user?.role === 'Cashier' ? cashierNavigation.map(item => item.name) : [...adminNavigation.map(item => item.name), 'Self-Service Kiosk'];
    if (!allowed.includes(name)) return;
    const readEntities: Record<string, [string, string]> = { Dashboard: ['Dashboard', 'Overview'], 'Queue Display': ['Queue', 'Display'], 'Counter Management': ['Counter', 'All counters'], 'Priority Counter': ['Queue ticket', 'Priority lane'], 'Queue List': ['Queue ticket', 'All tickets'], 'Self-Service Kiosk': ['Kiosk options', 'Transaction choices'], 'History Logs': ['Activity log', 'All records'], Recommendations: ['Recommendation', 'Current insights'], Settings: ['Settings', 'Workspace preferences'], 'My Counter': ['Counter', 'Assigned counter'] };
    if (readEntities[name]) logCrud('Read', readEntities[name][0], readEntities[name][1], `Viewed ${name}.`);
    setView(name); setMobileNav(false); setFullscreen(false); setProfileOpen(false);
  };
  function endSession(isExpired = false) {
    logCrud('Delete', 'Session', user?.name || 'Current session', isExpired ? 'Session ended from the expiry preview.' : 'User logged out.');
    setUser(null); setExpired(isExpired); setLogoutOpen(false); setProfileOpen(false); setMobileNav(false); setFullscreen(false); setNotice('');
  }
  if (!user) return <LoginScreen expired={expired} counters={counters} onLogin={(role, counterId) => { const name = role === 'Cashier' ? `Cashier ${counterId}` : 'Maria Santos'; const actor = `${name} (${role})`; if (role === 'Cashier' && counterId) setCounters(current => current.map(counter => counter.id === counterId && !counter.name ? { ...counter, name } : counter)); logCrud('Create', 'Session', actor, `Signed in with ${role} role${counterId ? ` at Counter ${counterId}` : ''}.`, 'Success', actor); logCrud('Read', role === 'Admin' ? 'Dashboard' : 'Counter', role === 'Admin' ? 'Overview' : `Counter ${counterId}`, `Loaded ${role === 'Admin' ? 'Dashboard' : 'My Counter'} workspace.`, 'Success', actor); setUser({ name, role, counterId }); setExpired(false); setView(role === 'Admin' ? 'Dashboard' : 'My Counter'); }}/>;
  return (
    <div className={`min-h-screen overflow-x-hidden bg-surface font-sans text-ink ${fullscreen && view === 'Queue Display' ? 'queue-display-tv' : ''}`}>
      {!fullscreen && <Sidebar items={user.role === 'Admin' ? adminNavigation : cashierNavigation} activeView={view} mobileOpen={mobileNav} onNavigate={navigate} onHelp={() => setNotice('For assistance, visit the Accounting Office, Ground Floor, or call (02) 8734-5601.')} />}
      <div className={!fullscreen ? 'md:ml-[72px] lg:ml-[238px]' : ''}>
        <header className={`flex min-h-[88px] items-center justify-between gap-4 border-b border-line bg-surface-raised px-5 md:px-8 ${fullscreen && view === 'Queue Display' ? 'hidden' : ''}`}>
          <div className="flex items-center gap-3"><button aria-label="Toggle navigation" className={`${button} px-2 lg:hidden`} onClick={() => setMobileNav(!mobileNav)}><Icon name="menu"/></button><div><p className="text-sm font-semibold text-ink">Tuition Fee Queue Management</p><p className="mt-1 text-xs text-ink-muted">Accounting & Cashier’s Office</p></div></div>
          <div className="flex items-center gap-3 md:gap-5"><div className="hidden text-right md:block"><p className="text-sm font-medium">{now.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}<span className="mx-2 text-ink-muted">|</span>{time}</p><p className="mt-1 text-xs text-ink-muted">Philippine Standard Time</p></div><button onClick={() => setNotice(`${tickets.length} students are waiting. ${activeCounters.length} counters are active.`)} aria-label="View queue notifications" className={`${button} relative hidden border border-line px-3 sm:flex`}><Icon name="bell"/><span className="absolute right-3 top-2 h-1.5 w-1.5 rounded-full bg-accent-bright"/></button>
            <div className="relative"><button onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-label={`${user.name} - ${user.role}, profile options`} className={`${button} gap-3 px-1`}><span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint text-sm font-bold text-brand">MS</span><span className="hidden text-left xl:block"><span className="block text-sm font-semibold">{user.name} - {user.role}</span><span className="block text-xs font-normal text-ink-muted">Accounting Office</span></span><Icon name="chevron" className={`h-4 w-4 ${profileOpen ? '-rotate-90' : 'rotate-90'}`}/></button>
              {profileOpen && <><button aria-label="Close profile options" tabIndex={-1} onClick={() => setProfileOpen(false)} className="fixed inset-0 z-40 cursor-default"/><div onKeyDown={e => { if (e.key === 'Escape') { setProfileOpen(false); (e.currentTarget.parentElement?.querySelector('button') as HTMLButtonElement)?.focus(); } }} className={`${panel} absolute right-0 top-full z-50 mt-3 w-72 p-3`}><div className="border-b border-line px-3 py-3"><p className="text-sm font-semibold">{user.name}</p><p className="mt-1 text-sm text-ink-muted">{user.role} · Mock session</p></div><button onClick={() => endSession(true)} className={`${button} mt-2 w-full justify-start text-ink-muted`}><Icon name="clock"/>Preview session expired</button><button onClick={() => { setProfileOpen(false); setLogoutOpen(true); }} className={`${button} w-full justify-start text-cancelled`}><Icon name="logout"/>Log Out</button></div></>}
            </div>
          </div>
        </header>
        <main className={fullscreen && view === 'Queue Display' ? 'mx-auto max-w-none p-5 md:p-8 xl:p-12' : 'mx-auto max-w-[1680px] p-5 md:p-8'}>
          <div className={`mb-7 flex flex-wrap items-center justify-between gap-4 ${fullscreen && view === 'Queue Display' ? 'hidden' : ''}`}>
            <div><div className="mb-2 flex items-center gap-2 text-xs text-ink-muted">Workspace<Icon name="chevron" className="h-3 w-3"/><span className="text-brand">{view}</span></div><h1 className="text-title font-bold tracking-tight text-ink">{view === 'Queue List' ? 'Queue list' : view === 'Dashboard' ? 'Dashboard overview' : view === 'Queue Display' ? 'Queue display' : view === 'Counter Management' ? 'Counter management' : view === 'Priority Counter' ? 'Priority lane' : view === 'My Counter' ? 'My counter' : view}</h1><p className="mt-1.5 text-sm text-ink-muted">{view === 'Queue List' ? 'Review tickets, check wait status, and call students to an active counter.' : view === 'Dashboard' ? 'Queue length, counter availability, and student service at a glance.' : view === 'Queue Display' ? 'Now serving and next in line.' : view === 'Counter Management' ? 'Manage cashier assignments, availability, and daily performance.' : view === 'Priority Counter' ? 'Dedicated service for PWD, senior, pregnant, and emergency students.' : view === 'My Counter' ? 'Call the next student, complete service, and keep your lane moving.' : view === 'Recommendations' ? 'Staffing guidance based on queue volume and counter availability.' : view === 'Settings' ? 'Session and workspace preferences.' : view === 'History Logs' ? 'Review user activity and every queue event across the workspace.' : 'Get your queue number for the Accounting & Cashier’s Office.'}</p></div>
            {view === 'Dashboard' ? <div className="flex gap-3"><select aria-label="Report period" value={period} onChange={e => setPeriod(e.target.value)} className={`${button} border border-line bg-surface-raised`}><option>Today</option><option>This week</option><option>This month</option></select><button onClick={exportReport} className={`${button} bg-brand text-white hover:bg-brand-deep`}><Icon name="download" className="h-4 w-4"/>Export report</button></div> : view === 'History Logs' ? <button onClick={exportHistoryLogs} className={`${button} bg-brand text-white hover:bg-brand-deep`}><Icon name="download" className="h-4 w-4"/>Export logs</button> : view === 'Queue Display' && <button className={`${button} border border-line bg-surface-raised`} onClick={() => setFullscreen(!fullscreen)}><Icon name="screen"/>{fullscreen ? 'Exit display mode' : 'Display mode'}</button>}
          </div>

          {['My Counter', 'Recommendations', 'Settings'].includes(view) && <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-brand-line bg-brand-wash p-5"><div><h2 className="text-xl font-bold text-brand">{view === 'My Counter' ? 'Cashier Control Panel' : view}</h2><p className="mt-1 text-sm text-ink-muted">{view === 'My Counter' ? `Your workspace · Counter ${cashierCounter.id} · ${cashierCounter.priority ? 'Priority' : 'Regular'} lane` : view === 'Settings' ? 'Preview preferences and session controls' : 'Practical insights for smoother student service'}</p></div><span className="rounded-full bg-surface-raised px-3 py-1.5 text-xs font-semibold text-brand">{user.role} workspace</span></div>}
          {view === 'My Counter' && <MyCounterView counter={cashierCounter} tickets={tickets.filter(ticket => ticket.priority === cashierCounter.priority)} serviceMinutes={Math.floor((now.getTime() - (servingSince[cashierCounter.id] || now.getTime())) / 60000)} called={cashierCounter.number === calledTicket} onCall={() => callNext(cashierCounter.id)} onComplete={() => completeCounter(cashierCounter.id)} onSkip={() => { const record = queueRows.find(row => row.number === cashierCounter.number); if (record) ticketAction(record, 'Skip'); }} onRecall={() => setNotice(`${cashierCounter.number}, please proceed to Counter ${cashierCounter.id}.`)} onToggle={() => toggleCounter(cashierCounter.id)} onNavigate={navigate}/>}
          {view === 'Recommendations' && <RecommendationsView priorityWaiting={priorityTickets.length} onNavigate={navigate}/>}
          {view === 'Settings' && <SettingsView soundEnabled={soundEnabled} onSoundChange={enabled => { logCrud('Update', 'Settings', 'Announcement sound', `Preference set to ${enabled ? 'on' : 'off'}.`); setSoundEnabled(enabled); }} announcementRepeats={announcementRepeats} onAnnouncementRepeatsChange={setAnnouncementRepeats} onTestAnnouncement={() => { if (!speakAnnouncement('Regular queue number 18, please proceed to counter 1.', announcementRepeats)) setNotice('Speech announcements are not supported by this browser.'); }} onNavigate={navigate} onExpire={() => endSession(true)}/>}

          {view === 'Queue List' && <QueueListView rows={queueRows} searchedRows={searchedRows} visibleRows={visibleRows} search={queueSearch} status={queueStatus} currentPage={currentPage} pageCount={pageCount} sort={queueSort} onSearch={value => { setQueueSearch(value); setQueuePage(1); }} onStatus={value => { setQueueStatus(value); setQueuePage(1); }} onPage={setQueuePage} onSort={key => setQueueSort(current => ({ key, direction: current.key === key && current.direction === 'ascending' ? 'descending' : 'ascending' }))} onAction={ticketAction} onClear={() => { setQueueSearch(''); setQueueStatus('All'); setQueuePage(1); }}/>}

          {view === 'Dashboard' && <DashboardView activeCounters={activeCounters} counters={counters} tickets={tickets} served={served} factor={factor} utilization={utilization} peakWait={peakWait} peakIndex={peakIndex} waitY={waitY} hourly={hourly} transactions={transactions} servedBase={servedBase} filtered={filtered} levelFilter={levelFilter} setLevelFilter={setLevelFilter} navigate={navigate} callNext={callNext}/>}

          {view === 'Queue Display' && <QueueDisplayView fullscreen={fullscreen} onExit={() => setFullscreen(false)} time={time} now={now} activeCounters={activeCounters} tickets={tickets} calledTicket={calledTicket} servingSince={servingSince} onCallNext={callNext} soundEnabled={soundEnabled} announcementRepeats={announcementRepeats}/>}

          {view === 'Counter Management' && <CounterManagementView counters={counters} activeCount={activeCounters.length} onAdd={addCounter} onCall={callNext} onToggle={toggleCounter} onComplete={completeCounter} onSetPriority={setPriorityCounter} onAssign={(id, name) => {
            const counter = counters.find(item => item.id === id);
            if (counter?.number) { logCrud('Update', 'Counter', String(id), 'Could not change assignment while a ticket is in service.', 'Blocked'); setNotice('Complete the current ticket before reassigning this counter.'); return; }
            if (name && counters.some(item => item.id !== id && item.name === name)) { logCrud('Update', 'Counter', String(id), 'Could not assign cashier because the cashier is assigned elsewhere.', 'Blocked'); setNotice('This cashier is already assigned to another counter.'); return; }
            logCrud('Update', 'Counter', String(id), name ? `Assigned ${name} to the counter.` : 'Removed cashier assignment from the counter.');
            setCounters(current => current.map(item => item.id === id ? { ...item, name, status: name ? item.status : 'Offline', utilization: name ? item.utilization : 0 } : item));
          }}/>}

          {view === 'Priority Counter' && <PriorityCounterView counters={priorityCounters} tickets={priorityTickets} activity={priorityLog} onCallNext={callNext} onRecall={openPriorityRecall} onSkip={skipPriority} onComplete={completeCounter}/>}
          {view === 'Self-Service Kiosk' && <SelfServiceKioskView student={student} setStudent={setStudent} level={level} setLevel={setLevel} transaction={transaction} setTransaction={setTransaction} otherTransaction={otherTransaction} setOtherTransaction={setOtherTransaction} priority={priority} setPriority={setPriority} receipt={receipt} step={kioskStep} setStep={setKioskStep} transactions={transactions} tickets={tickets} now={now} onGenerate={generateTicket} onNewTicket={() => { setReceipt(null); setStudent(''); setLevel('College'); setTransaction('Tuition Payment'); setOtherTransaction(''); setPriority(false); setKioskStep(0); }}/>}
          {view === 'History Logs' && user.role === 'Admin' && <HistoryLogsView entries={crudLogs}/>}
          <footer className="mt-7 flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-xs text-ink-muted"><span>© {now.getFullYear()} National Teachers College. All rights reserved.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-completed"/>UI prototype · Session-only mock data</span></footer>
        </main>
      </div>
      {notice && <div role="status" className="fixed bottom-6 left-1/2 z-50 flex w-[min(90vw,560px)] -translate-x-1/2 items-center gap-3 rounded-md bg-brand-deep px-5 py-4 text-sm text-white shadow-xl"><Icon name="bell" className="h-5 w-5 text-priority"/>{notice}<button className="ml-auto min-h-11 min-w-11 text-xl" onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div>}
      {logoutOpen && <LogoutDialog onCancel={() => setLogoutOpen(false)} onConfirm={() => endSession()}/>}
    </div>
  );
}

function LogoutDialog({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector('button')?.focus();
    return () => { document.body.style.overflow = oldOverflow; if (previous?.isConnected) previous.focus(); else (document.querySelector('[aria-label*="profile options"]') as HTMLElement)?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/55 p-5"><div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="logout-title" aria-describedby="logout-description" onKeyDown={e => {
    if (e.key === 'Escape') { e.preventDefault(); onCancel(); }
    if (e.key === 'Tab') { const buttons = dialog.current?.querySelectorAll('button'); if (!buttons) return; const first = buttons[0]; const last = buttons[buttons.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  }} className="w-full max-w-md rounded-md bg-surface-raised p-7 shadow-2xl"><div className="mb-5 inline-flex rounded-md bg-brand-wash p-3 text-brand"><Icon name="logout" className="h-6 w-6"/></div><h2 id="logout-title" className="text-xl font-bold text-ink">Are you sure you want to log out?</h2><p id="logout-description" className="mt-3 text-sm leading-6 text-ink-muted">You’ll return to the login screen. Your mock queue stays available for this preview visit.</p><div className="mt-7 flex justify-end gap-3"><button onClick={onCancel} className={`${button} border border-line`}>Cancel</button><button onClick={onConfirm} className={`${button} bg-brand text-white`}>Log Out</button></div></div></div>;
}

export default App;




