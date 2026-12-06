import { useEffect, useRef, useState } from 'react';

type IconName = 'grid' | 'screen' | 'ticket' | 'clock' | 'users' | 'activity' | 'arrow' | 'chevron' | 'download' | 'bell' | 'check' | 'school' | 'help' | 'logout' | 'menu' | 'print' | 'eye';
function Icon({ name, className = 'w-5 h-5' }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    screen: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M7 9h4m-4 4h8"/></>,
    ticket: <><path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7Z"/><path d="M15 7v3m0 3v2m0 2v1"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/></>,
    activity: <><path d="M3 17l5-5 4 3 8-11m-6 0h6v6M3 21h18"/></>,
    arrow: <path d="m7 14 5-5 5 5M12 9v11"/>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    download: <path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>,
    bell: <><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5l-2 3Z"/><path d="M10 21h4"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    school: <><path d="m2 9 10-6 10 6-10 6L2 9Zm4 3v6l6 3 6-3v-6M22 9v8"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3v2m-1 3h.01"/></>,
    logout: <path d="M9 4H4v16h5m0-8h12m-4-4 4 4-4 4"/>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    print: <><path d="M7 8V3h10v5M7 17H3V8h18v9h-4"/><path d="M7 14h10v7H7z"/></>,
  };
  return <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

type Ticket = { number: string; student: string; level: string; transaction: string; priority: boolean; time: string; priorityType?: string };
type TicketStatus = 'Waiting' | 'Now Serving' | 'Completed' | 'Skipped' | 'Cancelled';
type TicketRecord = Ticket & { name: string; status: TicketStatus };
const initialTickets: Ticket[] = [
  { number: 'R-013', student: '2024-00138', level: 'College', transaction: 'Tuition Payment', priority: false, time: '09:42 AM' },
  { number: 'P-005', student: '2023-00812', level: 'College', transaction: 'Balance Inquiry', priority: true, priorityType: 'Senior', time: '09:43 AM' },
  { number: 'R-014', student: '2024-00257', level: 'SHS', transaction: 'Tuition Payment', priority: false, time: '09:44 AM' },
  { number: 'R-015', student: '2022-00481', level: 'College', transaction: 'Installment Plan', priority: false, time: '09:46 AM' },
  { number: 'R-016', student: '2025-00094', level: 'JHS', transaction: 'Tuition Payment', priority: false, time: '09:48 AM' },
  { number: 'R-017', student: '2023-00362', level: 'College', transaction: 'Balance Inquiry', priority: false, time: '09:49 AM' },
  { number: 'P-006', student: '2024-00622', level: 'College', transaction: 'Tuition Payment', priority: true, priorityType: 'Pregnant', time: '09:50 AM' },
  { number: 'P-007', student: '2025-00173', level: 'SHS', transaction: 'Installment Plan', priority: true, priorityType: 'Emergency', time: '09:51 AM' },
];
type Counter = { id: number; number: string; name: string; transaction: string; priority: boolean; status: 'Active' | 'On Break' | 'Offline'; served: number; average: number; utilization: number; priorityType: string };
const initialCounters: Counter[] = [
  { id: 1, number: 'R-012', name: 'Maria Santos', transaction: 'Tuition Payment', priority: false, status: 'Active', served: 94, average: 5.2, utilization: 96, priorityType: '' },
  { id: 2, number: 'R-009', name: 'John Reyes', transaction: 'Balance Inquiry', priority: false, status: 'Active', served: 89, average: 4.8, utilization: 95, priorityType: '' },
  { id: 3, number: 'P-004', name: 'Ana Dela Cruz', transaction: 'Tuition Payment', priority: true, status: 'Active', served: 65, average: 6.1, utilization: 94, priorityType: 'PWD' },
  { id: 4, number: '', name: 'Carlo Mendoza', transaction: '', priority: false, status: 'On Break', served: 0, average: 0, utilization: 0, priorityType: '' },
  { id: 5, number: '', name: '', transaction: '', priority: false, status: 'Offline', served: 0, average: 0, utilization: 0, priorityType: '' },
];
const cashierNames = ['Maria Santos', 'John Reyes', 'Ana Dela Cruz', 'Carlo Mendoza', 'Isabel Garcia', 'Miguel Ramos'];
const waitingNames = ['Gabriel Mendoza', 'Lourdes Villanueva', 'Sofia Bautista', 'Joshua Dela Peña', 'Isabella Ramos', 'Nathaniel Lim', 'Camille Aquino', 'Rafael Santiago'];
const initialRecords: TicketRecord[] = [
  ...initialCounters.filter(c => c.number).map((c, i) => ({
    number: c.number, student: ['2024-00319', '2023-00584', '2022-00706'][i],
    name: ['Juan Miguel Santos', 'Angela Reyes', 'Patricia Dela Cruz'][i],
    level: ['College', 'SHS', 'College'][i], transaction: c.transaction,
    priority: c.priority, priorityType: c.priorityType, time: ['09:30 AM', '09:25 AM', '09:35 AM'][i], status: 'Now Serving' as TicketStatus,
  })),
  ...initialTickets.map((t, i) => ({ ...t, name: waitingNames[i], status: 'Waiting' as TicketStatus })),
  ...([
    ['R-010', '2024-00415', 'Maria Cristina Garcia', 'College', 'Tuition Payment', '09:05 AM', 'Completed'],
    ['R-011', '2025-00286', 'Paolo Fernandez', 'JHS', 'Balance Inquiry', '09:10 AM', 'Completed'],
    ['P-003', '2023-00932', 'Elena Rosario', 'College', 'Installment Plan', '09:15 AM', 'Completed'],
    ['R-008', '2024-00741', 'Luis Antonio Navarro', 'SHS', 'Tuition Payment', '09:00 AM', 'Skipped'],
  ]).map(([number, student, name, level, transaction, time, status]) => ({
    number, student, name, level, transaction, time, status: status as TicketStatus, priority: number.startsWith('P'),
  })),
];
const statusColors: Record<TicketStatus, string> = {
  Waiting: 'bg-amber-50 text-amber-900', 'Now Serving': 'bg-blue-50 text-blue-900',
  Completed: 'bg-emerald-50 text-emerald-800', Skipped: 'bg-orange-50 text-orange-900', Cancelled: 'bg-red-50 text-red-800',
};
const hourly = [20, 38, 60, 55, 42, 35, 30, 25, 22];
const peakWait = Math.max(...hourly);
const peakIndex = hourly.indexOf(peakWait);
const waitY = (minutes: number) => 215 - (minutes / peakWait) * 150;
const transactions = [{ label: 'Tuition Payment', count: 158, color: '#244596' }, { label: 'Balance Inquiry', count: 52, color: '#7096e5' }, { label: 'Installment Plan', count: 27, color: '#f5b700' }, { label: 'Other', count: 11, color: '#dbe3f1' }];
const servedBase = transactions.reduce((sum, item) => sum + item.count, 0);
const button = 'min-h-11 inline-flex items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50';
const panel = 'rounded-xl border border-slate-200 bg-white shadow-[0_2px_4px_0_#172b4d03]';
type Role = 'Admin' | 'Cashier';
const adminNavigation: { name: string; icon: IconName }[] = [
  { name: 'Dashboard', icon: 'grid' }, { name: 'Queue Display', icon: 'screen' },
  { name: 'Counter Management', icon: 'users' }, { name: 'Priority Counter', icon: 'school' },
  { name: 'Queue List', icon: 'menu' }, { name: 'Recommendations', icon: 'activity' }, { name: 'Settings', icon: 'help' },
];
const cashierNavigation: { name: string; icon: IconName }[] = [{ name: 'My Counter', icon: 'screen' }, { name: 'Queue List', icon: 'menu' }, { name: 'Priority Counter', icon: 'school' }];

function App() {
  const [user, setUser] = useState<{ name: string; role: Role } | null>(null);
  const [expired, setExpired] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [view, setView] = useState('Dashboard');
  const [now, setNow] = useState(new Date());
  const [tickets, setTickets] = useState(initialTickets);
  const [counters, setCounters] = useState(initialCounters);
  const [served, setServed] = useState(servedBase);
  const [period, setPeriod] = useState('Today');
  const [levelFilter, setLevelFilter] = useState('All levels');
  const [student, setStudent] = useState('');
  const [level, setLevel] = useState('College');
  const [transaction, setTransaction] = useState('Tuition Payment');
  const [priority, setPriority] = useState(false);
  const [receipt, setReceipt] = useState<Ticket | null>(null);
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [priorityLog, setPriorityLog] = useState<{ message: string; time: string }[]>([]);
  const [records, setRecords] = useState(initialRecords);
  const [queueSearch, setQueueSearch] = useState('');
  const [queueStatus, setQueueStatus] = useState('All');
  const [queuePage, setQueuePage] = useState(1);
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer); }, []);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 5000); return () => clearTimeout(timer); }, [notice]);
  const time = now.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' });
  const filtered = tickets.filter(t => levelFilter === 'All levels' || t.level === levelFilter);
  const factor = period === 'This week' ? 5 : period === 'This month' ? 21 : 1;
  const activeCounters = counters.filter(c => c.status === 'Active');
  const priorityCounter = counters.find(c => c.priority)!;
  const priorityTickets = tickets.filter(t => t.priority);
  const utilization = activeCounters.length ? Math.round(activeCounters.reduce((sum, c) => sum + c.utilization, 0) / activeCounters.length) : 0;
  const queueRows = records.map(record => ({
    ...record,
    status: counters.some(c => c.number === record.number) ? 'Now Serving' as TicketStatus
      : tickets.some(t => t.number === record.number) ? 'Waiting' as TicketStatus : record.status,
  }));
  const searchedRows = queueRows.filter(row => [row.number, row.name, row.student, row.level, row.transaction, row.priority ? 'Priority' : 'Regular'].join(' ').toLowerCase().includes(queueSearch.trim().toLowerCase()));
  const visibleRows = searchedRows.filter(row => queueStatus === 'All' || row.status === queueStatus);
  const pageCount = Math.max(1, Math.ceil(visibleRows.length / 5));
  const currentPage = Math.min(queuePage, pageCount);
  function archiveTicket(number: string, status: TicketStatus) {
    setRecords(current => current.map(r => r.number === number ? { ...r, status } : r));
  }
  function ticketAction(record: TicketRecord, action: 'Call' | 'Skip' | 'Cancel') {
    if (action === 'Call') {
      const serving = counters.find(c => c.number === record.number);
      if (serving) { setNotice(`${record.number}, please proceed to Counter ${serving.id}.`); return; }
      const matching = activeCounters.filter(c => c.priority === record.priority && (user?.role !== 'Cashier' || c.id === (record.priority ? 3 : 1)));
      const counter = matching.find(c => !c.number) || matching[0];
      if (!counter) { setNotice('Open a counter for this lane before calling a student.'); return; }
      if (counter.number) { archiveTicket(counter.number, 'Completed'); setServed(s => s + 1); }
      setCounters(current => current.map(c => c.id === counter.id ? { ...c, number: record.number, transaction: record.transaction, priorityType: record.priorityType || 'Priority Student', served: c.served + (c.number ? 1 : 0) } : c));
      setTickets(current => current.filter(t => t.number !== record.number));
      archiveTicket(record.number, 'Now Serving');
      setNotice(`${record.number}, please proceed to Counter ${counter.id}.`);
      return;
    }
    setTickets(current => current.filter(t => t.number !== record.number));
    setCounters(current => current.map(c => c.number === record.number ? { ...c, number: '', transaction: '', priorityType: '' } : c));
    archiveTicket(record.number, action === 'Skip' ? 'Skipped' : 'Cancelled');
    setNotice(`${record.number} ${action === 'Skip' ? 'skipped. You can call this ticket again from the Skipped tab.' : 'cancelled and removed from the active queue.'}`);
  }
  function logPriority(message: string) {
    setPriorityLog(log => [{ message, time: new Date().toLocaleTimeString('en-PH') }, ...log].slice(0, 6));
    setNotice(message);
  }
  function completeCounter(id: number) {
    const counter = counters.find(c => c.id === id);
    if (!counter?.number) return;
    archiveTicket(counter.number, 'Completed');
    setCounters(current => current.map(c => c.id === id ? { ...c, number: '', transaction: '', priorityType: '', served: c.served + 1 } : c));
    setServed(s => s + 1);
    logPriority(`${counter.number} completed at Counter ${id}.`);
  }
  function toggleCounter(id: number) {
    const counter = counters.find(c => c.id === id)!;
    if (counter.status === 'Active' && counter.number) { setNotice('Complete the current ticket before closing this counter.'); return; }
    if (!counter.name) { setNotice('Assign a cashier before opening this counter.'); return; }
    if (counter.status !== 'Active' && counters.some(c => c.id !== id && c.name === counter.name && c.status === 'Active')) { setNotice('This cashier is already serving at another counter.'); return; }
    setCounters(current => current.map(c => c.id === id ? { ...c, status: c.status === 'Active' ? 'Offline' : 'Active', utilization: c.status === 'Active' ? 0 : 95 } : c));
  }
  function callNext(id: number) {
    const counter = counters.find(c => c.id === id)!;
    if (counter.status !== 'Active') { setNotice('Open this counter before calling a student.'); return; }
    const next = tickets.find(t => counter.priority ? t.priority : !t.priority);
    if (!next) { setNotice('No students waiting for this lane.'); return; }
    if (counter.number) archiveTicket(counter.number, 'Completed');
    archiveTicket(next.number, 'Now Serving');
    setCounters(current => current.map(c => c.id === id ? { ...c, number: next.number, transaction: next.transaction, priorityType: next.priorityType || 'Priority Student', served: c.served + (c.number ? 1 : 0) } : c));
    setTickets(current => current.filter(t => t.number !== next.number));
    if (counter.number) setServed(s => s + 1);
    if (counter.priority) logPriority(`${next.number}, please proceed to Counter ${id}.`);
    else setNotice(`${next.number}, please proceed to Counter ${id}.`);
  }
  function skipPriority() {
    if (!priorityCounter.number) return;
    const skipped: Ticket = records.find(r => r.number === priorityCounter.number) || { number: priorityCounter.number, student: 'Returning student', level: 'College', transaction: priorityCounter.transaction, priority: true, priorityType: priorityCounter.priorityType, time };
    archiveTicket(priorityCounter.number, 'Waiting');
    setTickets(current => [...current, skipped]);
    setCounters(current => current.map(c => c.priority ? { ...c, number: '', transaction: '', priorityType: '' } : c));
    logPriority(`${skipped.number} skipped and moved to the end of the priority queue.`);
  }
  function addCounter() {
    const id = Math.max(...counters.map(c => c.id)) + 1;
    setCounters(current => [...current, { id, number: '', name: '', transaction: '', priority: false, status: 'Offline', served: 0, average: 0, utilization: 0, priorityType: '' }]);
    setNotice(`Counter ${id} added. Assign a cashier to get started.`);
  }
  function generateTicket(e: React.FormEvent) {
    e.preventDefault();
    const allNumbers = records.map(r => r.number);
    const max = Math.max(0, ...allNumbers.filter(n => n.startsWith(priority ? 'P' : 'R')).map(n => Number(n.slice(2))));
    const ticket = { number: `${priority ? 'P' : 'R'}-${String(max + 1).padStart(3, '0')}`, student, level, transaction, priority, time };
    setTickets(t => [...t, ticket]); setReceipt(ticket);
    setRecords(current => [...current, { ...ticket, name: 'Walk-in student', status: 'Waiting' }]);
  }
  function exportReport() {
    const csv = ['Ticket,Student ID,Level,Transaction,Priority,Time', ...filtered.map(t => [t.number, t.student, t.level, t.transaction, t.priority, t.time].join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a'); link.href = url; link.download = 'ntc-queue-report.csv'; link.click(); URL.revokeObjectURL(url);
    setNotice('Queue report downloaded.');
  }
  const navigate = (name: string) => {
    const allowed = user?.role === 'Cashier' ? cashierNavigation.map(item => item.name) : [...adminNavigation.map(item => item.name), 'Self-Service Kiosk'];
    if (!allowed.includes(name)) return;
    setView(name); setMobileNav(false); setFullscreen(false); setProfileOpen(false);
  };
  function endSession(isExpired = false) {
    setUser(null); setExpired(isExpired); setLogoutOpen(false); setProfileOpen(false); setMobileNav(false); setFullscreen(false); setNotice('');
  }
  if (!user) return <LoginScreen expired={expired} onLogin={role => { setUser({ name: 'Maria Santos', role }); setExpired(false); setView(role === 'Admin' ? 'Dashboard' : 'My Counter'); }}/>;
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f8fc] font-sans text-slate-800">
      {!fullscreen && <aside className={`${mobileNav ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-40 w-[238px] flex-col overflow-y-auto border-r border-slate-200 bg-white lg:flex`}>
        <div className="flex h-[88px] items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#d6ad4a] bg-[#1e3a8a] text-white"><Icon name="school" className="h-7 w-7"/></div>
          <div><div className="text-[15px] font-extrabold leading-tight tracking-tight text-[#1e3a8a]">NATIONAL TEACHERS<br/>COLLEGE</div><div className="mt-1 text-xs tracking-[.13em] text-slate-600">EXCELLENCE SINCE 1928</div></div>
        </div>
        <div className="px-6 pb-4 pt-8 text-xs font-semibold tracking-[.13em] text-slate-500">WORKSPACE</div>
        <nav className="space-y-2 px-4" aria-label="Main navigation">
          {(user.role === 'Admin' ? adminNavigation : cashierNavigation).map(item => <button key={item.name} onClick={() => navigate(item.name)} aria-current={view === item.name ? 'page' : undefined} className={`${button} w-full justify-start px-3 ${view === item.name ? 'bg-[#1e3a8a] text-white shadow-md shadow-blue-900/10' : 'text-slate-600 hover:bg-slate-100'}`}><Icon name={item.icon}/>{item.name}{view === item.name && <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5b700]"/>}</button>)}
        </nav>
        <div className="mx-5 mt-9 rounded-xl border border-blue-100 bg-[#f5f8ff] p-4"><div className="flex items-center gap-2 text-sm font-semibold text-[#1e3a8a]"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Queue system online</div><p className="mt-2 text-xs leading-5 text-slate-600">Cashier availability is updated<br/>across your workspace.</p><div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>{activeCounters.length} of {counters.length} counters active</div></div>
        <div className="mt-auto p-5"><div className="rounded-xl bg-[#fffbec] p-4"><div className="text-sm font-semibold text-slate-800">A smoother school day.</div><p className="mt-1 text-xs leading-5 text-slate-600">Less waiting. More learning.</p><div className="mt-3 h-1 w-9 rounded-full bg-[#f5b700]"/></div><button onClick={() => setNotice('For assistance, visit the Accounting Office, Ground Floor, or call (02) 8734-5601.')} className={`${button} mt-4 w-full justify-start px-1 text-slate-600`}><Icon name="help"/>Help & support<Icon name="chevron" className="ml-auto h-4 w-4"/></button><p className="mt-4 border-t border-slate-100 pt-5 text-xs text-slate-500">NTC Queue Management · v1.0</p></div>
      </aside>}
      <div className={!fullscreen ? 'lg:ml-[238px]' : ''}>
        <header className="flex min-h-[88px] items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3"><button aria-label="Toggle navigation" className={`${button} px-2 lg:hidden`} onClick={() => setMobileNav(!mobileNav)}><Icon name="menu"/></button><div><p className="text-sm font-semibold text-slate-800">Tuition Fee Queue Management</p><p className="mt-1 text-xs text-slate-500">Accounting & Cashier’s Office</p></div></div>
          <div className="flex items-center gap-3 md:gap-5"><div className="hidden text-right md:block"><p className="text-sm font-medium">{now.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}<span className="mx-2 text-slate-300">|</span>{time}</p><p className="mt-1 text-xs text-slate-500">Philippine Standard Time</p></div><button onClick={() => setNotice(`${tickets.length} students are waiting. ${activeCounters.length} counters are active.`)} aria-label="View queue notifications" className={`${button} relative hidden border border-slate-200 px-3 sm:flex`}><Icon name="bell"/><span className="absolute right-3 top-2 h-1.5 w-1.5 rounded-full bg-amber-500"/></button>
            <div className="relative"><button onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-label={`${user.name} - ${user.role}, profile options`} className={`${button} gap-3 px-1`}><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf0fd] text-sm font-bold text-[#1e3a8a]">MS</span><span className="hidden text-left xl:block"><span className="block text-sm font-semibold">{user.name} - {user.role}</span><span className="block text-xs font-normal text-slate-600">Accounting Office</span></span><Icon name="chevron" className={`h-4 w-4 ${profileOpen ? '-rotate-90' : 'rotate-90'}`}/></button>
              {profileOpen && <><button aria-label="Close profile options" tabIndex={-1} onClick={() => setProfileOpen(false)} className="fixed inset-0 z-40 cursor-default"/><div onKeyDown={e => { if (e.key === 'Escape') { setProfileOpen(false); (e.currentTarget.parentElement?.querySelector('button') as HTMLButtonElement)?.focus(); } }} className={`${panel} absolute right-0 top-full z-50 mt-3 w-72 p-3`}><div className="border-b border-slate-100 px-3 py-3"><p className="text-sm font-semibold">{user.name}</p><p className="mt-1 text-sm text-slate-600">{user.role} · Mock session</p></div><button onClick={() => endSession(true)} className={`${button} mt-2 w-full justify-start text-slate-700`}><Icon name="clock"/>Preview session expired</button><button onClick={() => { setProfileOpen(false); setLogoutOpen(true); }} className={`${button} w-full justify-start text-red-800`}><Icon name="logout"/>Log Out</button></div></>}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1680px] p-5 md:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div><div className="mb-2 flex items-center gap-2 text-xs text-slate-500">Workspace<Icon name="chevron" className="h-3 w-3"/><span className="text-[#1e3a8a]">{view}</span></div><h1 className="text-[28px] font-bold tracking-[-.04em] text-[#162541]">{view === 'Queue List' ? 'Queue list' : view === 'Dashboard' ? 'Dashboard overview' : view === 'Queue Display' ? 'A little closer to your turn.' : view === 'Counter Management' ? 'Counter management' : view === 'Priority Counter' ? 'A little extra care. A dedicated lane.' : 'Your next step starts here.'}</h1><p className="mt-1.5 text-sm text-slate-500">{view === 'Queue List' ? 'Every student, every ticket. Keep today’s queue moving with confidence.' : view === 'Dashboard' ? 'A real-time look at your queues, counters, and student service.' : view === 'Queue Display' ? 'Please take a seat and wait for your ticket number to be called.' : view === 'Counter Management' ? 'Manage cashier assignments, availability, and daily performance.' : view === 'Priority Counter' ? 'Dedicated service for PWD, senior, pregnant, and emergency students.' : 'Get your queue number for the Accounting & Cashier’s Office.'}</p></div>
            {view === 'Dashboard' ? <div className="flex gap-3"><select aria-label="Report period" value={period} onChange={e => setPeriod(e.target.value)} className={`${button} border border-slate-200 bg-white`}><option>Today</option><option>This week</option><option>This month</option></select><button onClick={exportReport} className={`${button} bg-[#1e3a8a] text-white hover:bg-blue-900`}><Icon name="download" className="h-4 w-4"/>Export report</button></div> : view === 'Queue Display' && <button className={`${button} border border-slate-200 bg-white`} onClick={() => setFullscreen(!fullscreen)}><Icon name="screen"/>{fullscreen ? 'Exit display mode' : 'Display mode'}</button>}
          </div>

          {['My Counter', 'Recommendations', 'Settings'].includes(view) && <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-5"><div><h2 className="text-xl font-bold text-[#1e3a8a]">{view === 'My Counter' ? 'Cashier Control Panel' : view}</h2><p className="mt-1 text-sm text-slate-600">{view === 'My Counter' ? 'Your workspace · Counter 1 · Regular lane' : view === 'Settings' ? 'Preview preferences and session controls' : 'Practical insights for smoother student service'}</p></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-blue-900">{user.role} workspace</span></div>}
          {view === 'My Counter' && <div className="grid items-start gap-6 md:grid-cols-2"><section className={`${panel} p-6`}><CounterCard counter={counters[0]} large onCall={() => callNext(1)}/><div className="mt-4 grid grid-cols-2 gap-3"><button disabled={!counters[0].number} onClick={() => completeCounter(1)} className={`${button} bg-emerald-700 text-white`}><Icon name="check"/>Complete</button><button disabled={!counters[0].number} onClick={() => { const record = queueRows.find(r => r.number === counters[0].number); if (record) ticketAction(record, 'Skip'); }} className={`${button} border border-slate-200`}>Skip ticket</button></div><button onClick={() => toggleCounter(1)} className={`${button} mt-3 w-full border border-slate-200`}>{counters[0].status === 'Active' ? 'Close my counter' : 'Open my counter'}</button></section><section className={`${panel} p-6`}><h2 className="font-semibold">Next in your lane</h2><div className="mt-4 divide-y divide-slate-100">{tickets.filter(t => !t.priority).slice(0, 5).map(t => <div key={t.number} className="flex justify-between gap-4 py-4"><span className="font-bold text-blue-900">{t.number}</span><span className="text-sm text-slate-600">{t.transaction}</span></div>)}</div><button onClick={() => navigate('Queue List')} className={`${button} mt-4 w-full bg-blue-50 text-blue-900`}>View queue list<Icon name="chevron"/></button><p className="mt-5 text-sm text-slate-600">You have served {counters[0].served} students today.</p></section></div>}
          {view === 'Recommendations' && <div className="grid gap-5 md:grid-cols-2">{[{ title: 'Cover the morning peak', text: 'Add 1 cashier during the 9-11 AM peak. The model peaks at 60 minutes at 10 AM.', action: 'Manage counters', target: 'Counter Management', icon: 'users' }, { title: 'Protect the priority lane', text: `${priorityTickets.length} priority students are waiting. Keep Counter 3 available for assisted service.`, action: 'View priority lane', target: 'Priority Counter', icon: 'ticket' }].map(item => <section key={item.title} className={`${panel} p-6`}><div className="mb-5 inline-flex rounded-xl bg-amber-50 p-3 text-amber-900"><Icon name={item.icon as IconName}/></div><h2 className="text-lg font-semibold">{item.title}</h2><p className="my-3 text-sm leading-6 text-slate-600">{item.text}</p><button onClick={() => navigate(item.target)} className={`${button} mt-3 bg-[#1e3a8a] text-white`}>{item.action}<Icon name="chevron" className="h-4 w-4"/></button></section>)}<p className="text-sm leading-6 text-slate-600 md:col-span-2">Model limitations: student arrivals vary, and emergencies and cashier absences are not included in the simulation.</p></div>}
          {view === 'Settings' && <section className={`${panel} max-w-3xl p-6`}><h2 className="mb-5 font-semibold">Workspace preferences</h2><label className="flex min-h-14 items-center justify-between gap-4 border-b border-slate-100 py-4 text-sm"><span><strong className="block font-medium">Announcement sound preference</strong><span className="mt-1 block text-slate-600">Visual preference only; audio is not played in this prototype.</span></span><input type="checkbox" checked={soundEnabled} onChange={e => setSoundEnabled(e.target.checked)} className="h-5 w-5 accent-blue-900"/></label><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 py-5"><div><p className="text-sm font-medium">Student-facing kiosk</p><p className="mt-1 text-sm text-slate-600">Open the existing ticket generator.</p></div><button onClick={() => navigate('Self-Service Kiosk')} className={`${button} border border-slate-200`}>Open kiosk</button></div><div className="flex flex-wrap items-center justify-between gap-3 py-5"><div><p className="text-sm font-medium">Session expired preview</p><p className="mt-1 text-sm text-slate-600">Return to login with the session-expired message.</p></div><button onClick={() => endSession(true)} className={`${button} border border-slate-200`}>Preview expiry</button></div><p className="rounded-lg bg-blue-50 p-4 text-sm leading-6 text-blue-900">UI-only prototype. Roles are simulated, preferences last for this visit, and no real authentication is performed.</p></section>}

          {view === 'Queue List' && <div>
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              {([{ label: 'Tickets issued', value: queueRows.length, icon: 'ticket' }, { label: 'Now serving', value: queueRows.filter(r => r.status === 'Now Serving').length, icon: 'users' }, { label: 'Waiting students', value: queueRows.filter(r => r.status === 'Waiting').length, icon: 'clock' }] as const).map(item => <div key={item.label} className={`${panel} flex items-center gap-4 p-5`}><div className="rounded-xl bg-blue-50 p-3 text-[#1e3a8a]"><Icon name={item.icon}/></div><div><p className="text-sm text-slate-600">{item.label}</p><p className="mt-1 text-3xl font-bold tracking-tight text-[#162541]">{String(item.value).padStart(2, '0')}</p></div></div>)}
            </div>
            <section className={`${panel} min-w-0 overflow-hidden`}>
              <div className="flex flex-wrap items-center justify-between gap-4 p-5"><div><h2 className="font-semibold text-[#162541]">Today’s tickets</h2><p className="mt-1 text-sm text-slate-600">Student records and service status in one place.</p></div><div className="flex w-full items-center gap-3 rounded-lg border border-slate-300 bg-white px-3 sm:w-80"><Icon name="users" className="h-4 w-4 text-slate-600"/><input type="search" aria-label="Search tickets by queue number, student name, ID, level, transaction, or lane" placeholder="Search name, student ID, or ticket…" value={queueSearch} onChange={e => { setQueueSearch(e.target.value); setQueuePage(1); }} className="min-h-11 min-w-0 flex-1 bg-transparent text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-600"/></div></div>
              <div role="tablist" aria-label="Filter tickets by status" className="flex gap-2 overflow-x-auto border-y border-slate-100 px-5 py-3">{['All', 'Waiting', 'Now Serving', 'Completed', 'Skipped', 'Cancelled'].map(status => <button key={status} role="tab" aria-selected={queueStatus === status} onClick={() => { setQueueStatus(status); setQueuePage(1); }} className={`${button} shrink-0 px-3 ${queueStatus === status ? 'bg-[#1e3a8a] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>{status}<span className={`rounded-md px-1.5 py-0.5 text-xs ${queueStatus === status ? 'bg-white text-[#1e3a8a]' : 'bg-slate-100 text-slate-600'}`}>{searchedRows.filter(row => status === 'All' || row.status === status).length}</span></button>)}</div>
              <div className="overflow-x-auto">
                <table className="w-full whitespace-nowrap text-left text-sm"><caption className="sr-only">Student queue tickets, filtered by search and status</caption><thead className="bg-slate-50 text-slate-600"><tr>{['Queue No.', 'Student Name', 'Student ID', 'Level', 'Transaction', 'Lane', 'Time Issued', 'Status', 'Actions'].map(label => <th scope="col" key={label} className="px-4 py-4 font-medium">{label}</th>)}</tr></thead><tbody>{visibleRows.slice((currentPage - 1) * 5, currentPage * 5).map(row => <tr key={row.number} className="border-t border-slate-100 hover:bg-slate-50/60">
                  <td className="px-4 py-5 font-bold text-[#1e3a8a]">{row.number}</td><td className="px-4 py-5 font-medium">{row.name}</td><td className="px-4 py-5 text-slate-600">{row.student}</td><td className="px-4 py-5 text-slate-600">{row.level}</td><td className="px-4 py-5 text-slate-600">{row.transaction}</td><td className="px-4 py-5"><span className={`rounded-md px-2 py-1 text-xs font-semibold ${row.priority ? 'bg-amber-50 text-amber-900' : 'bg-slate-100 text-slate-700'}`}>{row.priority ? '★ Priority' : 'Regular'}</span></td><td className="px-4 py-5 text-slate-600">{row.time}</td><td className="px-4 py-5"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[row.status]}`}>{row.status}</span></td>
                  <td className="px-4 py-3"><div className="flex gap-1">{(['Call', 'Skip', 'Cancel'] as const).map(action => <button key={action} disabled={row.status === 'Completed' || row.status === 'Cancelled' || (action === 'Skip' && row.status === 'Skipped')} aria-label={`${action} ticket ${row.number} for ${row.name}`} onClick={() => ticketAction(row, action)} className={`${button} px-2 ${action === 'Call' ? 'text-blue-900 hover:bg-blue-50' : action === 'Skip' ? 'text-amber-900 hover:bg-amber-50' : 'text-red-800 hover:bg-red-50'}`}>{action}</button>)}</div></td>
                </tr>)}</tbody></table>
                {!visibleRows.length && <div role="status" className="p-12 text-center"><p className="font-semibold">No tickets found</p><p className="mt-2 text-sm text-slate-600">Try another search or choose a different status.</p><button onClick={() => { setQueueSearch(''); setQueueStatus('All'); setQueuePage(1); }} className={`${button} mt-4 text-blue-900`}>Clear filters</button></div>}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-5"><p aria-live="polite" className="text-sm text-slate-600">Showing {visibleRows.length ? (currentPage - 1) * 5 + 1 : 0}–{Math.min(currentPage * 5, visibleRows.length)} of {visibleRows.length} tickets</p><nav aria-label="Ticket list pagination" className="flex gap-2"><button disabled={currentPage === 1} onClick={() => setQueuePage(currentPage - 1)} className={`${button} border border-slate-200 px-3`}>Previous</button>{Array.from({ length: pageCount }, (_, i) => <button key={i} aria-label={`Page ${i + 1}`} aria-current={currentPage === i + 1 ? 'page' : undefined} onClick={() => setQueuePage(i + 1)} className={`${button} min-w-11 px-2 ${currentPage === i + 1 ? 'bg-[#1e3a8a] text-white' : 'border border-slate-200'}`}>{i + 1}</button>)}<button disabled={currentPage === pageCount} onClick={() => setQueuePage(currentPage + 1)} className={`${button} border border-slate-200 px-3`}>Next</button></nav></div>
            </section>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-600"><Icon name="help" className="h-4 w-4"/>Call uses an active counter in the matching lane and completes its previous service. Cancelled tickets remain in the record.</p>
          </div>}

          {view === 'Dashboard' && <>
            <div className="mb-6 flex items-center gap-3 rounded-lg border border-blue-100 bg-[#eef3ff] px-4 py-3 text-sm text-[#284478]"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100"><Icon name="activity" className="h-3.5 w-3.5"/></span><span><strong>Your service overview.</strong> {activeCounters.length} of {counters.length} counters are active.</span><span className="ml-auto hidden items-center gap-1.5 whitespace-nowrap text-xs md:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>Live updates</span></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: 'Average waiting time', value: '45', unit: 'min', icon: 'clock', change: '12% less than yesterday', color: 'bg-blue-50 text-blue-800', type: 'down' },
                { label: 'Students served today', value: (served * factor).toLocaleString(), unit: 'students', icon: 'users', change: '18% more than yesterday', color: 'bg-emerald-50 text-emerald-700', type: 'up' },
                { label: 'Current queue length', value: String(tickets.length).padStart(2, '0'), unit: 'waiting', icon: 'ticket', change: `${tickets.filter(t => !t.priority).length} regular · ${tickets.filter(t => t.priority).length} priority`, color: 'bg-amber-50 text-amber-700', type: 'neutral' },
                { label: 'Cashier utilization', value: String(utilization), unit: '%', icon: 'activity', change: 'Across active counters', color: 'bg-violet-50 text-violet-700', type: 'neutral' },
              ].map(kpi => <div className={`${panel} p-5`} key={kpi.label}><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-600">{kpi.label}</span><div className={`flex h-9 w-9 items-center justify-center rounded-lg ${kpi.color}`}><Icon name={kpi.icon as IconName} className="h-[18px] w-[18px]"/></div></div><div className="mb-4 mt-3 flex items-baseline gap-2"><span className="text-[34px] font-bold leading-none tracking-tight text-[#152441]">{kpi.value}</span><span className="text-xs text-slate-500">{kpi.unit}</span></div><div className={`flex items-center gap-1 text-xs ${kpi.type === 'neutral' ? 'text-slate-500' : 'text-emerald-700'}`}>{kpi.type !== 'neutral' && <Icon name="arrow" className={`h-3 w-3 ${kpi.type === 'down' ? 'rotate-180' : ''}`}/>}{kpi.change}</div></div>)}
            </div>
            <div className="mt-6 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
              <div className="min-w-0 space-y-3">
              <section className={`${panel} min-w-0 p-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-semibold text-[#162541]">Student waiting time throughout the day</h2><p className="mt-1 text-sm text-slate-600">Average waiting time in minutes · 8 AM – 4 PM</p></div><span className="flex items-center gap-2 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-blue-800"/>Average wait (min)</span></div>
                <div className="overflow-x-auto">
                <svg viewBox="0 0 600 260" className="mt-4 w-full min-w-[520px]" role="img" aria-label={`Average waiting times from 8 AM to 4 PM in minutes: ${hourly.join(', ')}. Peak: ${8 + peakIndex} AM - ${peakWait} min.`}>
                  <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3b65c5" stopOpacity=".18"/><stop offset="100%" stopColor="#3b65c5" stopOpacity="0"/></linearGradient></defs>
                  {[0, 1, 2, 3].map(i => <g key={i}><line x1="34" x2="584" y1={65 + i * 50} y2={65 + i * 50} stroke="#e9edf4" strokeDasharray="4 4"/><text x="8" y={69 + i * 50} fontSize="12" fill="#475569">{peakWait * (3 - i) / 3}</text></g>)}
                  <path d={`M 38 215 ${hourly.map((n, i) => `L ${38 + i * 67} ${waitY(n)}`).join(' ')} L574 215 Z`} fill="url(#area)"/>
                  <polyline points={hourly.map((n, i) => `${38 + i * 67},${waitY(n)}`).join(' ')} fill="none" stroke="#2f54a5" strokeWidth="3" strokeLinejoin="round"/>
                  {hourly.map((n, i) => <g key={i}><circle cx={38 + i * 67} cy={waitY(n)} r={i === peakIndex ? 6 : 3.5} fill={i === peakIndex ? '#f5b700' : 'white'} stroke="#2f54a5" strokeWidth="2"/><text x={38 + i * 67} y="246" textAnchor="middle" fontSize="12" fill="#475569">{i < 4 ? `${8 + i} AM` : i === 4 ? '12 PM' : `${i - 4} PM`}</text></g>)}
                  <g transform={`translate(${38 + peakIndex * 67}, ${waitY(peakWait)})`}>
                    <line y1="-8" y2="-23" stroke="#b18100" strokeDasharray="3 2"/>
                    <rect x="-87" y="-53" width="174" height="29" rx="7" fill="#fff9e8" stroke="#f5b700"/>
                    <text y="-34" textAnchor="middle" fontSize="13" fontWeight="600" fill="#78350f">{`Peak: ${8 + peakIndex} AM - ${peakWait} min`}</text>
                  </g>
                </svg>
                </div>
                <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-3 text-sm text-slate-600"><Icon name="clock" className="h-4 w-4 text-blue-700"/><span>Peak waiting hour: <strong className="font-medium text-slate-700">9:00 AM - 11:00 AM</strong></span></div>
              </section>
              <aside className="flex items-start gap-3 rounded-xl border border-blue-100 bg-[#eef3ff] p-4 text-sm leading-6 text-slate-600"><Icon name="help" className="mt-0.5 h-5 w-5 text-[#1e3a8a]"/><p><strong className="font-semibold text-[#1e3a8a]">Model limitations:</strong> student arrivals vary, and emergencies and cashier absences are not included in the simulation.</p></aside>
              </div>
              <section className={`${panel} p-5`}><h2 className="font-semibold text-[#162541]">Transactions breakdown</h2><p className="mt-1 text-xs text-slate-500">A closer look at student needs</p><div className="flex items-center justify-center py-5"><div className="relative h-[156px] w-[156px] rounded-full" role="img" aria-label={transactions.map(t => `${t.label}: ${t.count}`).join(', ')} style={{ background: 'conic-gradient(#244596 0% 63.7%, #7096e5 63.7% 84.7%, #f5b700 84.7% 95.6%, #dbe3f1 95.6% 100%)' }}><div className="absolute inset-[22px] flex flex-col items-center justify-center rounded-full bg-white"><strong className="text-[30px] tracking-tight text-[#162541]">{servedBase * factor}</strong><span className="text-xs text-slate-500">Transactions</span></div></div></div><div className="space-y-3">{transactions.map(t => <div key={t.label} className="flex items-center gap-2 text-xs"><span className="h-2 w-2 rounded-full" style={{ background: t.color }}/><span className="text-slate-600">{t.label}</span><span className="ml-auto font-semibold">{Math.round(t.count / servedBase * 100)}%</span><span className="w-8 text-right text-slate-500">{t.count * factor}</span></div>)}</div></section>
            </div>
            <div className="mb-4 mt-7 flex items-center justify-between"><div className="flex items-center gap-2"><h2 className="text-base font-semibold text-[#162541]">Counter overview</h2><span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">{activeCounters.length} active</span></div><button onClick={() => navigate('Queue Display')} className={`${button} px-0 text-[#1e3a8a]`}>View queue display<Icon name="chevron" className="h-4 w-4"/></button></div>
            <div className="grid gap-4 md:grid-cols-3">{activeCounters.map(counter => <CounterCard key={counter.id} counter={counter} onCall={() => callNext(counter.id)}/>)}</div>
            <section className={`${panel} mt-6 overflow-hidden`}>
              <div className="flex flex-wrap items-center justify-between gap-3 p-5"><div className="flex items-center gap-2"><h2 className="font-semibold text-[#162541]">Waiting queue</h2><span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{filtered.length} students</span></div><select aria-label="Filter waiting queue by education level" value={levelFilter} onChange={e => setLevelFilter(e.target.value)} className="min-h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm"><option>All levels</option><option>JHS</option><option>SHS</option><option>College</option></select></div>
              <div className="overflow-x-auto"><table className="w-full whitespace-nowrap text-left text-sm"><thead className="border-y border-slate-100 bg-slate-50 text-xs text-slate-500"><tr>{['Ticket number', 'Student ID', 'Education level', 'Transaction', 'Time issued', 'Status'].map(h => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr></thead><tbody>{filtered.slice(0, 5).map(t => <tr key={t.number} className="border-b border-slate-100 last:border-0"><td className="px-5 py-4 font-bold text-[#1e3a8a]">{t.number}{t.priority && <span className="ml-2 text-amber-700">★</span>}</td><td className="px-5 py-4 text-slate-600">{t.student}</td><td className="px-5 py-4 text-slate-600">{t.level}</td><td className="px-5 py-4 text-slate-600">{t.transaction}</td><td className="px-5 py-4 text-slate-600">{t.time}</td><td className="px-5 py-4"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">Waiting</span></td></tr>)}</tbody></table>{filtered.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No students waiting in this education level.</p>}</div>
            </section>
          </>}

          {view === 'Queue Display' && <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#1e3a8a] p-6 text-white"><div><p className="text-sm text-blue-100">NATIONAL TEACHERS COLLEGE</p><h2 className="mt-2 text-2xl font-semibold">Accounting & Cashier’s Office</h2></div><div className="text-right"><div className="text-4xl font-bold tabular-nums">{time}</div><p className="mt-2 text-sm text-blue-100">{now.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p></div></div>
            <div className="mb-5 flex items-center justify-center gap-3"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500"/><h2 className="text-sm font-bold tracking-[.2em] text-[#1e3a8a]">NOW SERVING</h2></div>
            <div className="grid gap-5 md:grid-cols-3">{activeCounters.map(c => <CounterCard key={c.id} counter={c} large onCall={() => callNext(c.id)}/>)}</div>
            <div className={`${panel} mt-6 p-6`}><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">Next in line</h2><span className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900"><Icon name="clock" className="h-4 w-4"/>Estimated wait: {tickets.length * 2} minutes</span></div><div className="grid grid-cols-2 gap-3 md:grid-cols-5">{tickets.slice(0, 5).map((t, i) => <div className={`rounded-xl border p-5 text-center ${t.priority ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-slate-50'}`} key={t.number}><p className="text-xs text-slate-500">{i === 0 ? 'Up next' : `Position ${i + 1}`}</p><p className={`my-2 text-3xl font-bold ${t.priority ? 'text-amber-800' : 'text-[#1e3a8a]'}`}>{t.number}</p><p className="text-xs text-slate-600">{t.priority ? '★ Priority lane' : 'Regular lane'}</p></div>)}</div>{!tickets.length && <p className="py-8 text-center text-slate-600">All students have been called. Thank you for waiting.</p>}</div>
            <div className="mt-6 flex items-center gap-4 overflow-hidden rounded-xl border border-amber-200 bg-[#fff9e8] p-5"><Icon name="bell" className="h-6 w-6 text-amber-800"/><p className="text-sm font-medium text-amber-950">Please prepare your Student ID and Assessment Form. Priority service is available for PWD, pregnant students, senior citizens, and emergency cases.</p></div>
            <p className="mt-4 text-center text-xs text-slate-500">Interactive preview · “Call next” simulates a cashier calling a ticket.</p>
          </div>}

          {view === 'Counter Management' && <div>
            <section className={`${panel} mb-6 flex flex-wrap items-center justify-between gap-5 p-6`}>
              <div className="flex items-center gap-4"><div className="rounded-xl bg-blue-50 p-3 text-blue-900"><Icon name="users" className="h-7 w-7"/></div><div><p className="text-sm font-medium text-slate-600">Active Cashiers: <strong className="ml-2 text-2xl text-[#1e3a8a]">{activeCounters.length} / {counters.length}</strong></p><p className="mt-1 text-sm text-slate-600">Keep every lane moving with the right team.</p></div></div>
              <button onClick={addCounter} className={`${button} bg-[#1e3a8a] text-white`}><span className="text-xl">+</span>Add Counter</button>
            </section>
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"><Icon name="activity"/><span className="font-medium">Add 1 cashier during the 9-11 AM peak</span><span className="ml-auto hidden rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold md:block">Staffing recommendation</span></div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{counters.map(counter => <ManagedCounterCard key={counter.id} counter={counter} onToggle={() => toggleCounter(counter.id)} onComplete={() => completeCounter(counter.id)} onAssign={name => {
              if (counter.number) { setNotice('Complete the current ticket before reassigning this counter.'); return; }
              if (name && counters.some(c => c.id !== counter.id && c.name === name)) { setNotice('This cashier is already assigned to another counter.'); return; }
              setCounters(current => current.map(c => c.id === counter.id ? { ...c, name, status: name ? c.status : 'Offline', utilization: name ? c.utilization : 0 } : c));
            }}/>)}</div>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-600"><Icon name="help" className="h-4 w-4"/>Complete the current ticket before closing or reassigning a counter. Changes apply to this preview session.</p>
          </div>}

          {view === 'Priority Counter' && <div>
            <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-amber-200 bg-[#fff9e8] p-4"><span className="mr-auto text-sm font-semibold text-amber-950">A dedicated lane for those who need it most.</span>{['PWD', 'Senior', 'Pregnant', 'Emergency'].map(type => <span key={type} className="rounded-full border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900">{type}</span>)}</div>
            <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_1fr]">
              <section className={`${panel} overflow-hidden border-amber-200`}>
                <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-6 py-4"><h2 className="font-semibold text-amber-950">Counter {priorityCounter.id} · Priority lane</h2><span className="text-sm font-medium text-amber-900">{priorityCounter.status}</span></div>
                <div className="p-7 text-center"><p className="text-xs font-bold tracking-[.18em] text-amber-900">{priorityCounter.number ? 'NOW SERVING' : 'READY FOR THE NEXT STUDENT'}</p><p aria-live="polite" className="my-5 text-7xl font-extrabold tracking-tight text-[#1e3a8a]">{priorityCounter.number || '—'}</p>{priorityCounter.number && <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm font-semibold text-amber-900">{priorityCounter.priorityType}</span>}<p className="mt-5 text-sm text-slate-600">{priorityCounter.transaction || 'No ticket currently in service'}</p><p className="mt-2 text-sm font-medium text-slate-700">Cashier: {priorityCounter.name || 'Unassigned'}</p>
                  <div className="my-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-5"><div><p className="text-2xl font-bold text-[#1e3a8a]">{priorityTickets.length}</p><p className="mt-1 text-sm text-slate-600">Priority students waiting</p></div><div><p className="text-2xl font-bold text-[#1e3a8a]">{priorityCounter.served}</p><p className="mt-1 text-sm text-slate-600">Served today</p></div></div>
                  <div className="grid grid-cols-2 gap-3">
                    <button disabled={!priorityTickets.length || priorityCounter.status !== 'Active'} onClick={() => callNext(priorityCounter.id)} className={`${button} bg-[#f5b700] text-amber-950 hover:bg-amber-400`}><Icon name="chevron" className="h-4 w-4"/>Call Next</button>
                    <button disabled={!priorityCounter.number || priorityCounter.status !== 'Active'} onClick={() => logPriority(`${priorityCounter.number}, please proceed to Priority Counter ${priorityCounter.id}. Recalled.`)} className={`${button} border border-amber-300 text-amber-900`}><Icon name="bell" className="h-4 w-4"/>Recall</button>
                    <button disabled={!priorityCounter.number || priorityCounter.status !== 'Active'} onClick={skipPriority} className={`${button} border border-slate-200 text-slate-700`}>Skip</button>
                    <button disabled={!priorityCounter.number || priorityCounter.status !== 'Active'} onClick={() => completeCounter(priorityCounter.id)} className={`${button} bg-emerald-700 text-white`}><Icon name="check" className="h-4 w-4"/>Complete</button>
                  </div><p className="mt-4 text-xs leading-5 text-slate-600">Call Next completes the current service. Skip returns the ticket to the end of this lane. Recall shows a simulated announcement.</p>
                </div>
              </section>
              <div className="space-y-5">
                <section className={`${panel} overflow-hidden`}><div className="flex items-center justify-between border-b border-slate-100 p-5"><h2 className="font-semibold text-[#162541]">Priority queue</h2><span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">{priorityTickets.length} waiting</span></div><div className="divide-y divide-slate-100">{priorityTickets.map((ticket, i) => <div key={ticket.number} className="flex items-center gap-4 p-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-semibold text-amber-900">{i + 1}</span><div className="min-w-0"><p className="text-xl font-bold text-[#1e3a8a]">{ticket.number}</p><p className="mt-1 text-sm text-slate-600">{ticket.transaction}</p><p className="mt-1 text-xs text-slate-600">{ticket.student} · {ticket.time}</p></div><span className="ml-auto shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">{ticket.priorityType || 'Priority'}</span></div>)}{!priorityTickets.length && <p className="p-8 text-center text-sm text-slate-600">No priority students waiting. You’re all caught up.</p>}</div></section>
                <section className={`${panel} p-5`}><h2 className="mb-4 font-semibold text-[#162541]">Lane activity</h2><div aria-live="polite" className="space-y-4">{priorityLog.length ? priorityLog.map((entry, i) => <div className="flex items-start gap-3" key={`${entry.time}-${i}`}><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500"/><div><p className="text-sm text-slate-700">{entry.message}</p><p className="mt-1 text-xs text-slate-600">{entry.time}</p></div></div>) : <p className="text-sm leading-6 text-slate-600">Your call, recall, skip, and completion actions will appear here with live timestamps.</p>}</div></section>
              </div>
            </div>
          </div>}

          {view === 'Self-Service Kiosk' && <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_1fr]">
            <form onSubmit={generateTicket} className={`${panel} p-6 md:p-8`}><div className="mb-7 flex items-center gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-900"><Icon name="ticket" className="h-6 w-6"/></div><div><h2 className="text-lg font-bold">Get your queue ticket</h2><p className="mt-1 text-sm text-slate-500">Tell us a little about your visit.</p></div></div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="student">Student ID <span className="text-red-700">*</span></label><input id="student" required pattern="[A-Za-z0-9\-]{4,20}" title="Enter 4–20 letters, numbers, or hyphens." value={student} onChange={e => setStudent(e.target.value)} placeholder="e.g. 2024-00138" className="mb-6 min-h-12 w-full rounded-lg border border-slate-300 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-600"/>
              <fieldset className="mb-6"><legend className="mb-3 text-sm font-semibold">Education level</legend><div className="grid grid-cols-3 gap-3">{['JHS', 'SHS', 'College'].map(l => <button type="button" aria-pressed={level === l} key={l} onClick={() => setLevel(l)} className={`${button} min-h-14 border ${level === l ? 'border-blue-800 bg-blue-50 text-blue-900' : 'border-slate-200 text-slate-600'}`}>{l}</button>)}</div></fieldset>
              <fieldset className="mb-6"><legend className="mb-3 text-sm font-semibold">What can we help you with?</legend><div className="grid gap-3 sm:grid-cols-2">{transactions.map(t => <button key={t.label} type="button" aria-pressed={transaction === t.label} onClick={() => setTransaction(t.label)} className={`${button} min-h-14 justify-start border ${transaction === t.label ? 'border-blue-800 bg-blue-50 text-blue-900' : 'border-slate-200 text-slate-600'}`}><span className={`flex h-4 w-4 items-center justify-center rounded-full border ${transaction === t.label ? 'border-blue-800 bg-blue-800' : 'border-slate-300'}`}>{transaction === t.label && <span className="h-1.5 w-1.5 rounded-full bg-white"/>}</span>{t.label}</button>)}</div></fieldset>
              <label className="mb-7 flex min-h-20 cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"><input type="checkbox" checked={priority} onChange={e => setPriority(e.target.checked)} className="mt-1 h-5 w-5 accent-[#1e3a8a]"/><span><span className="text-sm font-semibold text-amber-950">I am a Priority Student</span><span className="mt-1 block text-xs leading-5 text-amber-900">PWD, pregnant, senior citizen, or emergency case. Please prepare supporting identification.</span></span></label>
              <button className={`${button} min-h-13 w-full bg-[#1e3a8a] text-white hover:bg-blue-900`} type="submit"><Icon name="ticket"/>Generate my ticket<Icon name="chevron" className="ml-auto h-4 w-4"/></button><p className="mt-4 text-center text-xs leading-5 text-slate-500">Your information is used for this queue preview only.</p>
            </form>
            <div className={`${panel} overflow-hidden`}><div className="border-b border-slate-100 p-5 text-sm font-semibold">Your ticket preview</div>{receipt ? <div className="p-7 text-center" aria-live="polite"><div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Icon name="check"/></div><p className="text-sm font-semibold text-[#1e3a8a]">NATIONAL TEACHERS COLLEGE</p><p className="mt-1 text-xs text-slate-500">Accounting & Cashier’s Office</p><p className="mt-7 text-xs font-bold tracking-widest text-slate-500">{receipt.priority ? 'PRIORITY' : 'REGULAR'} QUEUE NUMBER</p><p className={`my-3 text-7xl font-extrabold tracking-tight ${receipt.priority ? 'text-amber-700' : 'text-[#1e3a8a]'}`}>{receipt.number}</p><p className="text-sm text-slate-600">{receipt.transaction} · {receipt.level}</p><div className="my-6 border-y border-dashed border-slate-300 py-5"><p className="text-sm">{now.toLocaleDateString('en-PH')} · {receipt.time}</p><div className="mt-4 grid grid-cols-2"><div><p className="text-xl font-bold">{Math.max(0, tickets.findIndex(t => t.number === receipt.number))}</p><p className="text-xs text-slate-500">People ahead</p></div><div><p className="text-xl font-bold">{Math.max(0, tickets.findIndex(t => t.number === receipt.number)) * 2} min</p><p className="text-xs text-slate-500">Estimated wait</p></div></div></div><div className="mx-auto grid h-20 w-20 grid-cols-7 gap-0.5 border-4 border-white" role="img" aria-label="Decorative QR code placeholder, not scannable">{Array.from({ length: 49 }, (_, i) => <span key={i} className={(i * 13 + Math.floor(i / 7)) % 3 ? 'bg-slate-900' : 'bg-white'}/>)}</div><p className="mt-2 text-xs text-slate-500">QR placeholder · Preview ticket</p><p className="my-5 text-sm text-slate-600">Please watch the queue display for your number.</p><button onClick={() => window.print()} className={`${button} w-full border border-slate-200`}><Icon name="print" className="h-4 w-4"/>Print ticket</button><button onClick={() => { setReceipt(null); setStudent(''); setPriority(false); }} className={`${button} mt-2 w-full text-blue-900`}>Start a new ticket</button></div> : <div className="flex min-h-[470px] flex-col items-center justify-center px-10 text-center"><div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50 text-blue-800"><Icon name="ticket" className="h-10 w-10"/></div><h3 className="text-lg font-semibold">You’re one step away.</h3><p className="mt-3 max-w-64 text-sm leading-6 text-slate-500">Complete the form to get your queue number. Your ticket will appear right here.</p><div className="mt-8 rounded-lg bg-slate-50 px-5 py-3 text-xs text-slate-600"><Icon name="clock" className="mr-2 inline h-4 w-4"/>Current estimated wait: {tickets.length * 2} min</div></div>}</div>
          </div>}
          <footer className="mt-7 flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500"><span>© {now.getFullYear()} National Teachers College. All rights reserved.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>UI prototype · Session-only mock data</span></footer>
        </main>
      </div>
      {notice && <div role="status" className="fixed bottom-6 left-1/2 z-50 flex w-[min(90vw,560px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-slate-900 px-5 py-4 text-sm text-white shadow-xl"><Icon name="bell" className="h-5 w-5 text-amber-300"/>{notice}<button className="ml-auto min-h-11 min-w-11 text-xl" onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div>}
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
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-5"><div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="logout-title" aria-describedby="logout-description" onKeyDown={e => {
    if (e.key === 'Escape') { e.preventDefault(); onCancel(); }
    if (e.key === 'Tab') { const buttons = dialog.current?.querySelectorAll('button'); if (!buttons) return; const first = buttons[0]; const last = buttons[buttons.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  }} className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"><div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-900"><Icon name="logout" className="h-6 w-6"/></div><h2 id="logout-title" className="text-xl font-bold text-[#162541]">Are you sure you want to log out?</h2><p id="logout-description" className="mt-3 text-sm leading-6 text-slate-600">You’ll return to the login screen. Your mock queue stays available for this preview visit.</p><div className="mt-7 flex justify-end gap-3"><button onClick={onCancel} className={`${button} border border-slate-300`}>Cancel</button><button onClick={onConfirm} className={`${button} bg-[#1e3a8a] text-white`}>Log Out</button></div></div></div>;
}

function LoginScreen({ expired, onLogin }: { expired: boolean; onLogin: (role: Role) => void }) {
  const [mode, setMode] = useState<'login' | 'reset'>('login');
  const [role, setRole] = useState<Role>(() => { try { return localStorage.getItem('ntc-demo-role') === 'Cashier' ? 'Cashier' : 'Admin'; } catch { return 'Admin'; } });
  const [username, setUsername] = useState(() => { try { return localStorage.getItem('ntc-demo-username') || ''; } catch { return ''; } });
  const [remember, setRemember] = useState(() => { try { return !!localStorage.getItem('ntc-demo-username'); } catch { return false; } });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetValue, setResetValue] = useState('');
  const [sent, setSent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const field = 'mt-2 min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blue-600';
  function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError(false);
    timer.current = setTimeout(() => {
      setLoading(false);
      const valid = (role === 'Admin' ? ['admin', 'NTC-001'] : ['cashier', 'NTC-002']).some(value => value.toLowerCase() === username.trim().toLowerCase()) && password === 'demo123';
      if (!valid) { setError(true); return; }
      try { if (remember) { localStorage.setItem('ntc-demo-username', username.trim()); localStorage.setItem('ntc-demo-role', role); } else { localStorage.removeItem('ntc-demo-username'); localStorage.removeItem('ntc-demo-role'); } } catch { /* Remembering is optional when storage is unavailable. */ }
      setPassword(''); onLogin(role);
    }, 850);
  }
  return <div className="grid min-h-screen overflow-x-hidden bg-[#f6f8fc] font-sans text-slate-800 lg:grid-cols-[1fr_1fr]">
    <section className="relative flex flex-col overflow-hidden bg-[#1e3a8a] p-7 text-white md:p-12 lg:min-h-screen lg:p-14 xl:p-20">
      <div className="flex items-center gap-3"><div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#f5b700]"><Icon name="school" className="h-9 w-9"/></div><div><p className="text-sm font-bold tracking-wide">NATIONAL TEACHERS COLLEGE</p><p className="mt-1 text-xs tracking-[.15em] text-blue-100">EXCELLENCE SINCE 1928</p></div></div>
      <div className="my-auto pt-10 lg:pt-16"><span className="inline-flex items-center gap-2 rounded-full border border-blue-700 bg-blue-900 px-3 py-1.5 text-xs font-medium text-blue-100"><span className="h-1.5 w-1.5 rounded-full bg-[#f5b700]"/>ACCOUNTING & CASHIER’S OFFICE</span><h1 className="mt-6 max-w-lg text-4xl font-bold leading-[1.16] tracking-[-.04em] xl:text-5xl">Tuition Fee Queue<br/>Management System<span className="text-[#f5b700]">.</span></h1><p className="mt-5 max-w-sm text-base leading-7 text-blue-100">Fast, fair, and organized tuition payments</p>
        <div className="relative mx-auto mb-7 mt-10 hidden max-w-md rounded-2xl border border-blue-600 bg-blue-900 p-5 shadow-xl lg:block" aria-label="Queue illustration showing ticket R-012 at Counter 1" role="img"><div className="flex items-center justify-between border-b border-blue-700 pb-3"><span className="text-xs tracking-widest text-blue-100">A SMOOTHER SCHOOL DAY</span><span className="h-2 w-2 rounded-full bg-emerald-300"/></div><div className="mt-5 flex items-center gap-4"><div className="flex-1 rounded-xl bg-white p-4 text-center"><p className="text-xs font-semibold text-blue-900">NOW SERVING</p><p className="mt-2 text-4xl font-extrabold text-[#1e3a8a]">R-012</p><p className="mt-2 text-xs text-slate-600">Please proceed to Counter 1</p></div><div className="space-y-3">{['R-013', 'R-014', 'R-015'].map(n => <div key={n} className="flex items-center gap-3 rounded-lg bg-blue-800 px-4 py-2"><Icon name="ticket" className="h-4 w-4 text-amber-300"/><span className="text-sm font-semibold">{n}</span></div>)}</div></div><div className="mt-5 flex items-center justify-center gap-3">{[1, 2, 3, 4].map(n => <div key={n} className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-600 text-blue-100"><Icon name="users" className="h-5 w-5"/></div>)}<span className="ml-2 h-1 w-10 rounded-full bg-[#f5b700]"/></div></div>
      </div><p className="mt-8 hidden text-xs text-blue-100 lg:block">Less waiting. More learning. · NTC Queue Management</p>
    </section>
    <main className="flex items-center justify-center p-5 py-10 md:p-12">
      <div className="w-full max-w-[460px]"><div className="mb-6 flex items-center justify-between"><span className="text-xs font-semibold tracking-widest text-slate-600">STAFF PORTAL</span><span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">UI DEMO</span></div>
        <section className={`${panel} p-6 md:p-8`}>
          <div className="mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-[#1e3a8a]"><Icon name={mode === 'login' ? 'school' : 'help'} className="h-6 w-6"/></div>
          <h2 className="text-3xl font-bold tracking-tight text-[#162541]">{mode === 'login' ? 'Welcome back.' : 'Forgot your password?'}</h2><p className="mb-6 mt-2 text-sm leading-6 text-slate-600">{mode === 'login' ? 'Log in to keep the school day moving.' : 'Enter your email or Employee ID to preview a reset request.'}</p>
          {mode === 'login' ? <form onSubmit={submit}>
            {expired && <div role="status" className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Session expired, please log in again</div>}
            <div role="tablist" aria-label="Login role" className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">{(['Admin', 'Cashier'] as const).map(value => <button type="button" role="tab" aria-selected={role === value} disabled={loading} onClick={() => { setRole(value); setError(false); }} key={value} className={`${button} ${role === value ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-600'}`}>{value === 'Admin' ? <Icon name="school" className="h-4 w-4"/> : <Icon name="users" className="h-4 w-4"/>}{value}</button>)}</div>
            <label htmlFor="login-username" className="block text-sm font-semibold">Username or Employee ID</label><input id="login-username" autoComplete="username" required disabled={loading} value={username} onChange={e => { setUsername(e.target.value); setError(false); }} placeholder="Enter your username or ID" className={`${field} mb-5`} aria-invalid={error} aria-describedby={error ? 'login-error' : undefined}/>
            <label htmlFor="login-password" className="block text-sm font-semibold">Password</label><div className="relative"><input id="login-password" autoComplete="current-password" type={showPassword ? 'text' : 'password'} required disabled={loading} value={password} onChange={e => { setPassword(e.target.value); setError(false); }} placeholder="Enter your password" className={`${field} pr-14`} aria-invalid={error} aria-describedby={error ? 'login-error' : undefined}/><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className={`${button} absolute bottom-0.5 right-1 px-3 text-slate-600`}><Icon name="eye"/>{showPassword && <span className="absolute h-0.5 w-6 -rotate-45 bg-slate-600"/>}</button></div>
            {error && <p id="login-error" role="alert" className="mt-3 text-sm text-red-700">Invalid username or password</p>}
            <div className="my-4 flex flex-wrap items-center justify-between gap-2"><label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-4 w-4 accent-blue-900"/>Remember me</label><button type="button" onClick={() => { setMode('reset'); setError(false); }} className={`${button} px-0 text-[#1e3a8a]`}>Forgot password?</button></div>
            <button type="submit" disabled={loading} aria-busy={loading} className={`${button} min-h-12 w-full bg-[#1e3a8a] text-white hover:bg-blue-900`}>{loading ? <><Icon name="clock" className="h-4 w-4"/>Logging in…</> : <>Log In<Icon name="chevron" className="h-4 w-4"/></>}</button>
          </form> : <form onSubmit={e => { e.preventDefault(); setLoading(true); timer.current = setTimeout(() => { setLoading(false); setSent(true); }, 850); }}>
            <label htmlFor="reset-id" className="text-sm font-semibold">Email or Employee ID</label><input id="reset-id" required disabled={loading} autoComplete="username" value={resetValue} onChange={e => { setResetValue(e.target.value); setSent(false); }} placeholder="e.g. maria.santos@ntc.edu.ph" className={`${field} mb-5`}/>
            {sent && <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900"><strong className="block">Reset request preview successful.</strong>No email was sent. This is a UI-only demonstration; use the demo credentials to log in.</div>}
            <button disabled={loading || !resetValue.trim()} aria-busy={loading} className={`${button} min-h-12 w-full bg-[#1e3a8a] text-white`}>{loading ? 'Sending…' : 'Send Reset Link'}</button><button type="button" disabled={loading} onClick={() => { setMode('login'); setSent(false); }} className={`${button} mt-3 w-full text-[#1e3a8a]`}>← Back to Login</button>
          </form>}
        </section>
        <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900"><p className="font-semibold">Try the prototype</p><p>Admin: <strong>admin</strong> or <strong>NTC-001</strong><br/>Cashier: <strong>cashier</strong> or <strong>NTC-002</strong><br/>Password: <strong>demo123</strong></p><p className="mt-2 text-xs leading-5 text-slate-600">Mock login only. Remember me saves your username and role on this device, not your password or session.</p></div>
        <p className="mt-6 text-center text-xs leading-5 text-slate-600">© {new Date().getFullYear()} National Teachers College<br/>For authorized school personnel · UI prototype</p>
      </div>
    </main>
  </div>;
}

function ManagedCounterCard({ counter, onToggle, onComplete, onAssign }: { counter: Counter; onToggle: () => void; onComplete: () => void; onAssign: (name: string) => void }) {
  const active = counter.status === 'Active';
  return <section className={`${panel} min-w-0 overflow-hidden`}>
    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-4"><h2 className="font-semibold text-[#162541]">Counter {counter.id}{counter.priority && <span className="ml-2 text-xs text-amber-800">★ Priority</span>}</h2><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${active ? 'bg-emerald-50 text-emerald-800' : counter.status === 'On Break' ? 'bg-amber-50 text-amber-900' : 'bg-slate-200 text-slate-700'}`}>{counter.status}</span></div>
    <div className="p-5"><div className="mb-5 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-900">{counter.name ? counter.name.split(' ').map(n => n[0]).slice(0, 2).join('') : '—'}</div><div><p className="text-sm font-semibold">{counter.name || 'No cashier assigned'}</p><p className="mt-1 text-xs text-slate-600">{active ? 'Ready to serve students' : 'Counter is not accepting tickets'}</p></div></div>
      <label className="mb-2 block text-sm font-medium text-slate-600" htmlFor={`cashier-${counter.id}`}>Assign Cashier</label><select id={`cashier-${counter.id}`} value={counter.name} onChange={e => onAssign(e.target.value)} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"><option value="">Select a cashier</option>{cashierNames.map(name => <option key={name}>{name}</option>)}</select>
      <div className="my-5 rounded-lg bg-slate-50 p-4"><p className="text-sm text-slate-600">Current ticket</p><p className="mt-1 text-3xl font-bold tracking-tight text-[#1e3a8a]">{counter.number || '—'}</p></div>
      <dl className="grid grid-cols-2 gap-3"><div><dt className="text-sm text-slate-600">Tickets served today</dt><dd className="mt-1 text-xl font-semibold">{counter.served}</dd></div><div><dt className="text-sm text-slate-600">Avg. service time</dt><dd className="mt-1 text-xl font-semibold">{counter.average ? `${counter.average} min` : '—'}</dd></div></dl>
      <div className="mb-5 mt-5"><div className="mb-2 flex justify-between text-sm text-slate-600"><span>Utilization</span><strong className="text-[#1e3a8a]">{counter.utilization}%</strong></div><div role="progressbar" aria-label={`Counter ${counter.id} utilization`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={counter.utilization} className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${counter.priority ? 'bg-[#f5b700]' : 'bg-[#1e3a8a]'}`} style={{ width: `${counter.utilization}%` }}/></div></div>
      {counter.number && <button onClick={onComplete} className={`${button} mb-3 w-full border border-slate-200 text-blue-900`}><Icon name="check" className="h-4 w-4"/>Complete current ticket</button>}
      <button onClick={onToggle} aria-pressed={active} aria-label={`${active ? 'Close' : 'Open'} Counter ${counter.id}`} className={`${button} w-full justify-between border border-slate-200`}><span>{active ? 'Counter open' : 'Open counter'}</span><span className={`flex h-6 w-11 items-center rounded-full p-1 ${active ? 'bg-[#1e3a8a]' : 'bg-slate-300'}`}><span className={`h-4 w-4 rounded-full bg-white transition-transform ${active ? 'translate-x-5' : ''}`}/></span></button>
    </div>
  </section>;
}

function CounterCard({ counter, large = false, onCall }: { counter: Counter; large?: boolean; onCall: () => void }) {
  return <div className={`${panel} overflow-hidden ${counter.priority ? 'border-amber-200' : ''}`}>
    <div className={`flex items-center justify-between border-b px-5 py-3 ${counter.priority ? 'border-amber-200 bg-[#fff9e8]' : 'border-slate-100 bg-slate-50/60'}`}><h3 className="text-sm font-semibold text-slate-700">Counter {counter.id}</h3><span className={`flex items-center gap-1.5 text-xs font-medium ${counter.priority ? 'text-amber-800' : 'text-emerald-700'}`}><span className={`h-1.5 w-1.5 rounded-full ${counter.priority ? 'bg-amber-500' : 'bg-emerald-500'}`}/>{counter.priority ? 'Priority lane' : 'Serving'}</span></div>
    <div className={`p-5 ${large ? 'py-9 text-center' : ''}`}><p className="text-xs text-slate-500">Now serving</p><div className={`mt-1 font-bold tracking-tight ${large ? 'text-5xl md:text-6xl xl:text-7xl' : 'text-3xl'} ${counter.priority ? 'text-amber-700' : 'text-[#1e3a8a]'}`}>{counter.number}</div><div className={`mt-2 flex items-center gap-2 text-xs text-slate-500 ${large ? 'justify-center' : ''}`}>{!large && <span>{counter.name}<span className="ml-2 text-slate-300">|</span></span>}<span>{counter.transaction}</span></div><button onClick={onCall} className={`${button} mt-4 w-full border ${large ? 'border-slate-200 text-[#1e3a8a]' : 'min-h-11 border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>Call next<Icon name="chevron" className="h-3.5 w-3.5"/></button></div>
  </div>;
}

export default App;
