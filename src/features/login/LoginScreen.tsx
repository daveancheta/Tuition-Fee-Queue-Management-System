import { useEffect, useRef, useState } from 'react';
import type { Role } from '../../data/types';
import Icon from '../../components/ui/Icon';
import { button, panel } from '../../lib/styles';

export default function LoginScreen({ expired, onLogin }: { expired: boolean; onLogin: (role: Role) => void }) {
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
  const field = 'mt-2 min-h-12 w-full rounded-md border border-line bg-surface-raised px-4 text-sm outline-none focus:ring-2 focus:ring-focus';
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
  return <div className="flex min-h-screen overflow-x-hidden flex-col items-center justify-center bg-surface px-4 py-8 font-sans text-ink">
    <div className="mb-7 flex w-full max-w-[520px] items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center border border-accent bg-brand text-white"><Icon name="school" className="h-7 w-7"/></div><div><p className="text-sm font-bold tracking-wide text-brand">NATIONAL TEACHERS COLLEGE</p><p className="mt-1 text-xs text-ink-muted">Accounting & Cashier’s Office</p></div></div>
    <main className="flex w-full items-center justify-center">
      <div className="w-full max-w-[520px]"><div className="mb-4 text-caption font-semibold text-ink-muted">STAFF PORTAL</div>
        <section className={`${panel} p-6 md:p-8`}>
          <div className="mb-5 inline-flex rounded-md bg-brand-wash p-3 text-brand"><Icon name={mode === 'login' ? 'school' : 'help'} className="h-6 w-6"/></div>
          <h2 className="text-3xl font-bold tracking-tight text-ink">{mode === 'login' ? 'Welcome back.' : 'Forgot your password?'}</h2><p className="mb-6 mt-2 text-sm leading-6 text-ink-muted">{mode === 'login' ? 'Log in to keep the school day moving.' : 'Enter your email or Employee ID to preview a reset request.'}</p>
          {mode === 'login' ? <form onSubmit={submit}>
            {expired && <div role="status" className="mb-5 rounded-md border border-accent-bright bg-priority-wash p-3 text-sm text-priority">Session expired, please log in again</div>}
            <div role="tablist" aria-label="Login role" className="mb-6 grid grid-cols-2 gap-1 rounded-md bg-surface-inset p-1">{(['Admin', 'Cashier'] as const).map(value => <button type="button" role="tab" aria-selected={role === value} disabled={loading} onClick={() => { setRole(value); setError(false); }} key={value} className={`${button} ${role === value ? 'bg-surface-raised text-brand shadow-sm' : 'text-ink-muted'}`}>{value === 'Admin' ? <Icon name="school" className="h-4 w-4"/> : <Icon name="users" className="h-4 w-4"/>}{value}</button>)}</div>
            <label htmlFor="login-username" className="block text-sm font-semibold">Username or Employee ID</label><input id="login-username" autoComplete="username" required disabled={loading} value={username} onChange={e => { setUsername(e.target.value); setError(false); }} placeholder="Enter your username or ID" className={`${field} mb-5`} aria-invalid={error} aria-describedby={error ? 'login-error' : undefined}/>
            <label htmlFor="login-password" className="block text-sm font-semibold">Password</label><div className="relative"><input id="login-password" autoComplete="current-password" type={showPassword ? 'text' : 'password'} required disabled={loading} value={password} onChange={e => { setPassword(e.target.value); setError(false); }} placeholder="Enter your password" className={`${field} pr-14`} aria-invalid={error} aria-describedby={error ? 'login-error' : undefined}/><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className={`${button} absolute bottom-0.5 right-1 px-3 text-ink-muted`}><Icon name="eye"/>{showPassword && <span className="absolute h-0.5 w-6 -rotate-45 bg-ink-muted"/>}</button></div>
            {error && <p id="login-error" role="alert" className="mt-3 text-sm text-cancelled">Invalid username or password</p>}
            <div className="my-4 flex flex-wrap items-center justify-between gap-2"><label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink-muted"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-4 w-4 accent-brand"/>Remember me</label><button type="button" onClick={() => { setMode('reset'); setError(false); }} className={`${button} px-0 text-brand`}>Forgot password?</button></div>
            <button type="submit" disabled={loading} aria-busy={loading} className={`${button} min-h-12 w-full bg-brand text-white hover:bg-brand-deep`}>{loading ? <><Icon name="clock" className="h-4 w-4"/>Logging in…</> : <>Log In<Icon name="chevron" className="h-4 w-4"/></>}</button>
          </form> : <form onSubmit={e => { e.preventDefault(); setLoading(true); timer.current = setTimeout(() => { setLoading(false); setSent(true); }, 850); }}>
            <label htmlFor="reset-id" className="text-sm font-semibold">Email or Employee ID</label><input id="reset-id" required disabled={loading} autoComplete="username" value={resetValue} onChange={e => { setResetValue(e.target.value); setSent(false); }} placeholder="e.g. maria.santos@ntc.edu.ph" className={`${field} mb-5`}/>
            {sent && <div role="status" className="mb-5 rounded-md border border-completed bg-completed-wash p-4 text-sm leading-6 text-completed"><strong className="block">Reset request preview successful.</strong>No email was sent. This is a UI-only demonstration; use the demo credentials to log in.</div>}
            <button disabled={loading || !resetValue.trim()} aria-busy={loading} className={`${button} min-h-12 w-full bg-brand text-white`}>{loading ? 'Sending…' : 'Send Reset Link'}</button><button type="button" disabled={loading} onClick={() => { setMode('login'); setSent(false); }} className={`${button} mt-3 w-full text-brand`}>← Back to Login</button>
          </form>}
        </section>
        <div className="mt-5 rounded-md border border-brand-line bg-brand-wash p-4 text-sm leading-6 text-brand"><p className="font-semibold">Try the prototype</p><p>Admin: <strong>admin</strong> or <strong>NTC-001</strong><br/>Cashier: <strong>cashier</strong> or <strong>NTC-002</strong><br/>Password: <strong>demo123</strong></p><p className="mt-2 text-xs leading-5 text-ink-muted">Mock login only. Remember me saves your username and role on this device, not your password or session.</p></div>
        <p className="mt-6 text-center text-xs leading-5 text-ink-muted">© {new Date().getFullYear()} National Teachers College<br/>For authorized school personnel · UI prototype</p>
      </div>
    </main>
  </div>;
}



