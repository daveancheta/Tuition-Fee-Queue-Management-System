import type { IconName } from '../../data/types';
import Icon from './Icon';

type SidebarItem = { name: string; icon: IconName };

type SidebarProps = {
  items: SidebarItem[];
  activeView: string;
  mobileOpen: boolean;
  onNavigate: (view: string) => void;
  onHelp: () => void;
};

/** Source-local shadcn-style sidebar, tuned to the NTC operations workspace. */
export default function Sidebar({ items, activeView, mobileOpen, onNavigate, onHelp }: SidebarProps) {
  return <>
    {mobileOpen && <button aria-label="Close navigation" onClick={() => onNavigate(activeView)} className="fixed inset-0 z-40 bg-ink/45 md:hidden"/>}
    <aside data-sidebar="sidebar" className={`${mobileOpen ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-50 w-[272px] flex-col border-r border-line bg-surface-raised text-ink shadow-panel transition-[width,transform] duration-200 md:flex md:w-[72px] md:shadow-none lg:w-[256px]`}>
      <div className="flex h-[88px] shrink-0 items-center gap-3 border-b border-line px-5 md:justify-center md:px-0 lg:justify-start lg:px-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white p-0.5"><img src={`${import.meta.env.BASE_URL}ntc-logo.png`} alt="" className="h-full w-full object-contain"/></div>
        <div className="min-w-0 md:hidden lg:block"><div className="text-sm font-extrabold leading-tight tracking-tight text-brand">NATIONAL TEACHERS<br/>COLLEGE</div><div className="mt-1 text-[10px] tracking-[.12em] text-ink-muted">EXCELLENCE SINCE 1928</div></div>
      </div>
      <div className="px-5 pb-3 pt-7 text-[11px] font-semibold uppercase tracking-[.13em] text-ink-muted md:hidden lg:block">Workspace</div>
      <nav className="grid gap-1 px-3 md:px-2 lg:px-3" aria-label="Main navigation">
        {items.map(item => <button key={item.name} title={item.name} onClick={() => onNavigate(item.name)} aria-label={item.name} aria-current={activeView === item.name ? 'page' : undefined} className={`group flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:justify-center md:px-0 lg:justify-start lg:px-3 ${activeView === item.name ? 'bg-brand text-white' : 'text-ink-muted hover:bg-surface-inset hover:text-ink'}`}>
          <Icon name={item.icon}/><span className="md:hidden lg:inline">{item.name}</span>{activeView === item.name && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-bright md:hidden lg:block"/>}
        </button>)}
      </nav>
      <div className="mt-auto border-t border-line p-3 md:px-2 lg:p-4">
        <button title="Help & support" aria-label="Help & support" onClick={onHelp} className="flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-inset hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus md:justify-center md:px-0 lg:justify-start lg:px-3"><Icon name="help"/><span className="md:hidden lg:inline">Help & support</span><Icon name="chevron" className="ml-auto hidden h-4 w-4 lg:block"/></button>
        <p className="mt-3 hidden border-t border-line px-3 pt-4 text-xs text-ink-muted lg:block">NTC Queue Management · v1.0</p>
      </div>
    </aside>
  </>;
}
