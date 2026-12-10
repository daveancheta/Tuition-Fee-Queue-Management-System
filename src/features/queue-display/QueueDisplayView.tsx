import { useEffect, useRef } from 'react';
import type { Counter, Ticket } from '../../data/types';
import Icon from '../../components/ui/Icon';
import CounterCard from '../../components/ui/CounterCard';
import { button, panel } from '../../lib/styles';
import { speakAnnouncement } from '../../lib/speech';

export default function QueueDisplayView({ fullscreen, onExit, time, now, activeCounters, tickets, calledTicket, servingSince, onCallNext, soundEnabled, announcementRepeats }: {
  fullscreen: boolean; onExit: () => void; time: string; now: Date; activeCounters: Counter[]; tickets: Ticket[];
  calledTicket: string; servingSince: Record<number, number>; onCallNext: (id: number) => void; soundEnabled: boolean; announcementRepeats: number;
}) {
  const previousNumbers = useRef(new Map(activeCounters.map(counter => [counter.id, counter.number])));
  useEffect(() => {
    for (const counter of activeCounters) {
      const previous = previousNumbers.current.get(counter.id) ?? '';
      previousNumbers.current.set(counter.id, counter.number);
      if (!soundEnabled || !counter.number || counter.number === previous) continue;
      const match = counter.number.match(/^([RP])-(\d+)$/i);
      const lane = counter.priority || match?.[1]?.toUpperCase() === 'P' ? 'Priority' : 'Regular';
      const number = match ? Number(match[2]) : counter.number;
      speakAnnouncement(`${lane} queue number ${number}, please proceed to counter ${counter.id}.`, announcementRepeats);
    }
  }, [activeCounters, soundEnabled, announcementRepeats]);
  return <div aria-live="polite">
    {fullscreen && <button onClick={onExit} className={`${button} fixed right-6 top-6 z-20 border border-line bg-surface-raised text-ink`}>Exit display</button>}
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line px-2 py-5"><div className="flex items-center gap-3"><img src={`${import.meta.env.BASE_URL}ntc-logo.png`} alt="" className="h-12 w-12 rounded-md border border-line bg-white p-0.5 object-contain"/><div><p className="text-caption font-semibold text-ink-muted">NATIONAL TEACHERS COLLEGE</p><h2 className="mt-1 text-title font-semibold">Accounting & Cashier’s Office</h2></div></div><div className="text-right"><div className="font-display text-display tabular-nums">{time}</div><p className="mt-1 text-caption text-ink-muted">{now.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p></div></div>
    <div className="mb-5 flex items-center gap-3"><span className="h-3 w-3 rounded-full bg-completed"/><h2 className="text-lg font-bold tracking-wide">Now serving</h2></div>
    <div className="grid gap-5 md:grid-cols-3">{activeCounters.map(counter => <CounterCard key={counter.id} counter={counter} large serviceMinutes={Math.floor((now.getTime() - (servingSince[counter.id] || now.getTime())) / 60000)} called={counter.number === calledTicket} showAction={false} onCall={() => onCallNext(counter.id)}/>)}</div>
    <section className={`${panel} mt-6 p-6`}><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">Next in line</h2><span className="flex items-center gap-2 bg-surface-inset px-4 py-2 text-sm font-medium"><Icon name="clock" className="h-4 w-4"/>Estimated wait: {tickets.length * 2} minutes</span></div><div className="grid grid-cols-2 gap-3 md:grid-cols-5">{tickets.slice(0, 5).map((ticket, i) => <div className={`border p-5 ${ticket.priority ? 'border-accent-bright bg-priority-wash' : 'border-line bg-surface-raised'}`} key={ticket.number}><p className="text-caption text-ink-muted">{i === 0 ? 'Up next' : `Position ${i + 1}`}</p><p className={`my-2 font-display text-[clamp(2.25rem,4vw,4rem)] font-semibold tabular-nums ${ticket.priority ? 'text-priority' : 'text-ink'}`}>{ticket.number}</p><p className="text-caption text-ink-muted">{ticket.priority ? 'Priority lane' : 'Regular lane'}</p></div>)}</div>{!tickets.length && <p className="py-8 text-center text-ink-muted">All students have been called. Thank you for waiting.</p>}</section>
    <div className="mt-6 flex items-center gap-4 border-l-4 border-accent-bright bg-priority-wash p-5"><Icon name="bell" className="h-6 w-6 shrink-0 text-priority"/><p className="text-sm font-medium text-priority">Please prepare your Student ID and Assessment Form. Priority service is available for PWD, pregnant students, senior citizens, and emergency cases.</p></div>
  </div>;
}
