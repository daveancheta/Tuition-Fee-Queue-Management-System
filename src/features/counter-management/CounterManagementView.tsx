import type { Counter } from '../../data/types';
import Icon from '../../components/ui/Icon';
import ManagedCounterCard from './ManagedCounterCard';
import { button, panel } from '../../lib/styles';

export default function CounterManagementView({ counters, activeCount, onAdd, onCall, onToggle, onComplete, onAssign, onSetPriority }: {
  counters: Counter[]; activeCount: number; onAdd: () => void; onCall: (id: number) => void; onToggle: (id: number) => void; onComplete: (id: number) => void; onAssign: (id: number, name: string) => void; onSetPriority: (id: number) => void;
}) {
  return <div><section className={`${panel} mb-6 flex flex-wrap items-center justify-between gap-5 p-6`}><div><p className="text-sm font-medium text-ink-muted">Active cashiers</p><p className="mt-1 font-display text-display tabular-nums text-ink">{activeCount}<span className="ml-2 font-sans text-base">/ {counters.length}</span></p></div><button onClick={onAdd} className={`${button} bg-brand text-white`}><span className="text-xl">+</span>Add counter</button></section>
    <div className="mb-6 flex items-center gap-3 border-l-4 border-accent bg-priority-wash px-4 py-3 text-sm text-priority"><Icon name="activity"/><span className="font-medium">Check cashier availability during the 9–11 AM peak.</span></div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{counters.map(counter => <ManagedCounterCard key={counter.id} counter={counter} onCall={() => onCall(counter.id)} onToggle={() => onToggle(counter.id)} onComplete={() => onComplete(counter.id)} onAssign={name => onAssign(counter.id, name)} onSetPriority={() => onSetPriority(counter.id)}/>)}</div>
    <p className="mt-5 flex items-center gap-2 text-sm text-ink-muted"><Icon name="help" className="h-4 w-4"/>Complete the current ticket before closing or reassigning a counter. Changes apply to this preview session.</p>
  </div>;
}
