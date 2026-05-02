import { Link, NavLink } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const MBBS_SERVICE_LINKS = [
  { label: 'Russia', to: '/mbbs/russia' },
  { label: 'Uzbekistan', to: '/mbbs/uzbekistan' },
  { label: 'KYRGYZSTAN', to: '/mbbs/kyrgyzstan' },
  { label: 'Georgia', to: '/mbbs/georgia' },
  { label: 'MBBS Vietnam', to: '/mbbs/vietnam' },
  { label: 'MBBS Nepal', to: '/mbbs/nepal' },
  { label: 'Kazakhstan', to: '/mbbs/kazakhstan' },
] as const;

type MbbsOurServicesSidebarProps = {
  activePath: string;
};

export default function MbbsOurServicesSidebar({ activePath }: MbbsOurServicesSidebarProps) {
  return (
    <aside className="h-fit rounded-sm border border-border/80 bg-card p-6 shadow-sm">
      <h2 className="font-sans text-base font-bold uppercase tracking-wide text-foreground/80">OUR SERVICES</h2>
      <div className="mt-2 flex h-0.5 w-28 max-w-full overflow-hidden rounded-full" aria-hidden>
        <span className="h-full w-10 shrink-0 bg-primary" />
        <span className="h-full flex-1 bg-border" />
      </div>
      <nav className="mt-6 font-sans">
        <ul className="space-y-3">
          {MBBS_SERVICE_LINKS.map((item) => {
            const baseClass =
              'group flex items-start gap-2 text-sm transition-colors text-muted-foreground hover:text-foreground';
            const chevron = (
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/70 group-hover:text-foreground" aria-hidden />
            );
            if (item.to === activePath) {
              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `${baseClass} ${isActive ? 'text-primary font-medium' : ''}`}
                    end
                  >
                    {chevron}
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            }
            return (
              <li key={item.label}>
                <Link to={item.to} className={baseClass}>
                  {chevron}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
