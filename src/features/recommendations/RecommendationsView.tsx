import Icon from '../../components/ui/Icon';
import type { IconName } from '../../data/types';
import { button, panel } from '../../lib/styles';

export default function RecommendationsView({ priorityWaiting, onNavigate }: { priorityWaiting: number; onNavigate: (view: string) => void }) {
  const cards = [
    { title: 'Cover the morning peak', text: 'Add 1 cashier during the 9–11 AM peak. Average waits peak at 60 minutes at 10 AM.', action: 'Manage counters', target: 'Counter Management', icon: 'users' as IconName },
    { title: 'Protect the priority lane', text: `${priorityWaiting} priority students are waiting. Keep Counter 3 available for assisted service.`, action: 'View priority lane', target: 'Priority Counter', icon: 'ticket' as IconName },
  ];
  return <div className="grid gap-5 md:grid-cols-2">{cards.map(card => <section key={card.title} className={`${panel} p-6`}><h2 className="text-lg font-semibold">{card.title}</h2><p className="my-3 text-sm leading-6 text-ink-muted">{card.text}</p><button onClick={() => onNavigate(card.target)} className={`${button} mt-3 bg-brand text-white`}>{card.action}<Icon name="chevron" className="h-4 w-4"/></button></section>)}<p className="text-sm leading-6 text-ink-muted md:col-span-2">Arrival estimates are directional; emergencies and cashier absences are not included.</p></div>;
}
