import type { Counter, Ticket } from '../../data/types';
import CounterCard from '../../components/ui/CounterCard';
import Icon from '../../components/ui/Icon';
import { button, panel } from '../../lib/styles';

export default function MyCounterView({ counter, tickets, serviceMinutes, called, onCall, onComplete, onSkip, onRecall, onToggle, onNavigate }: {
  counter: Counter; tickets: Ticket[]; serviceMinutes: number; called: boolean; onCall: () => void; onComplete: () => void; onSkip: () => void; onRecall: () => void; onToggle: () => void; onNavigate: (view: string) => void;
}) {
  const lane = counter.priority ? 'priority' : 'regular';
  return <div className="grid items-start gap-6 md:grid-cols-2"><section className={`${panel} p-6`}><CounterCard counter={counter} large serviceMinutes={serviceMinutes} called={called} onCall={onCall}/><div className="mt-4 grid grid-cols-3 gap-2"><button disabled={!counter.number} onClick={onComplete} className={`${button} bg-completed px-2 text-white`}><Icon name="check"/>Complete</button><button disabled={!counter.number} onClick={onSkip} className={`${button} border border-line px-2`}>Skip</button><button disabled={!counter.number} onClick={onRecall} className={`${button} border border-line px-2`}>Recall</button></div><button onClick={onToggle} className={`${button} mt-3 w-full border border-line`}>{counter.status === 'Active' ? 'Close my counter' : 'Open my counter'}</button></section>
    <section className={`${panel} p-6`}><h2 className="font-semibold">Next in your lane</h2><div className="mt-4 divide-y divide-line">{tickets.slice(0, 5).map(ticket => <div key={ticket.number} className="flex justify-between gap-4 py-4"><span className="font-bold text-brand">{ticket.number}</span><span className="text-sm text-ink-muted">{ticket.transaction}</span></div>)}</div>{!tickets.length && <p className="py-6 text-sm text-ink-muted">No {lane} tickets waiting.</p>}<button onClick={() => onNavigate('Queue List')} className={`${button} mt-4 w-full bg-brand-wash text-brand`}>View queue list<Icon name="chevron"/></button><p className="mt-5 text-sm text-ink-muted">You have served {counter.served} students today.</p></section>
  </div>;
}
