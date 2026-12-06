import { useEffect, useRef } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';

export function Button({ className = '', variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'quiet' }) {
  const styles = { primary: 'bg-brand text-white hover:bg-brand-deep', secondary: 'border border-line bg-surface-raised text-ink hover:bg-surface', quiet: 'text-ink-muted hover:bg-surface' };
  return <button className={`min-h-11 inline-flex items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:opacity-50 ${styles[variant]} ${className}`} {...props} />;
}

export function Badge({ children, tone = 'neutral', className = '' }: { children: ReactNode; tone?: 'neutral' | 'waiting' | 'serving' | 'completed' | 'skipped' | 'cancelled' | 'priority'; className?: string }) {
  return <span className={`inline-flex min-h-6 items-center gap-1.5 rounded-sm px-2 text-xs font-semibold badge-${tone} ${className}`}><span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"/>{children}</span>;
}

export function Card({ className = '', ...props }: HTMLAttributes<HTMLElement>) { return <section className={`rounded-md border border-line bg-surface-raised shadow-panel ${className}`} {...props} />; }
export function Field({ label, id, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; hint?: string }) {
  return <label htmlFor={id} className="grid gap-2 text-sm font-medium text-ink">{label}<input id={id} className="min-h-11 rounded-sm border border-line bg-surface-raised px-3 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" {...props}/>{hint && <span className="text-xs text-ink-muted">{hint}</span>}</label>;
}
export function Select({ label, id, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; id: string; children: ReactNode }) {
  return <label htmlFor={id} className="grid gap-2 text-sm font-medium text-ink">{label}<select id={id} className="min-h-11 rounded-sm border border-line bg-surface-raised px-3 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" {...props}>{children}</select></label>;
}
export function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector<HTMLElement>('button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])')?.focus();
    return () => { document.body.style.overflow = oldOverflow; previous?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-4" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section ref={dialog} role="dialog" aria-modal="true" aria-label={title} onKeyDown={e => { if (e.key === 'Escape') onClose(); if (e.key === 'Tab') { const items = dialog.current?.querySelectorAll<HTMLElement>('button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])'); if (!items?.length) return; const first = items[0], last = items[items.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } }} className="w-full max-w-lg rounded-md bg-surface-raised p-6 shadow-dialog"><h2 className="text-title font-semibold text-ink">{title}</h2><div className="mt-4">{children}</div></section></div>;
}
export function Tabs({ children, label }: { children: ReactNode; label: string }) { return <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">{children}</div>; }
export function Table({ children, className = '' }: HTMLAttributes<HTMLTableElement>) { return <div className="overflow-x-auto"><table className={`w-full border-collapse text-left text-sm ${className}`}>{children}</table></div>; }
export function Stat({ label, value, detail }: { label: string; value: ReactNode; detail?: ReactNode }) { return <div className="border-l-2 border-brand pl-4"><p className="text-caption text-ink-muted">{label}</p><p className="mt-1 text-display font-semibold tabular-nums text-ink">{value}</p>{detail && <p className="mt-1 text-sm text-ink-muted">{detail}</p>}</div>; }
export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) { return <div className="grid min-h-48 place-items-center border border-dashed border-line p-6 text-center"><div><h3 className="font-semibold text-ink">{title}</h3><p className="mt-2 text-sm text-ink-muted">{description}</p>{action && <div className="mt-4">{action}</div>}</div></div>; }
