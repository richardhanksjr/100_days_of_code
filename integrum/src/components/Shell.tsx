import { NavLink, Outlet } from 'react-router-dom'
import clsx from 'clsx'
import { Mark } from './Mark'
import { selectDue, selectForming, useIntegrum } from '../store'

const NAV = [
  { to: '/', label: 'Now', hint: 'Today’s work' },
  { to: '/capture', label: 'Capture', hint: 'Bring something in' },
  { to: '/landscape', label: 'Landscape', hint: 'Spatial partition' },
  { to: '/library', label: 'Library', hint: 'Formed concepts' },
  { to: '/tutor', label: 'Tutor', hint: 'Socratic session' },
]

const META = [
  { to: '/method', label: 'Method' },
  { to: '/plan', label: 'Plan' },
]

export const Shell = () => {
  const concepts = useIntegrum((s) => s.concepts)
  const due = selectDue(concepts).length
  const forming = selectForming(concepts).length

  return (
    <div className="min-h-svh bg-paper text-ink">
      <div className="flex min-h-svh">
        <aside className="sticky top-0 hidden h-svh w-[220px] shrink-0 flex-col border-r border-rule bg-paper-raised/70 px-5 py-6 lg:flex">
          <Brand />
          <nav className="mt-10 flex flex-1 flex-col gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'rounded-sm px-2 py-2',
                    isActive ? 'bg-paper-sunken' : 'hover:bg-paper-sunken/60',
                  )
                }
              >
                <span className="block text-[14px]">{item.label}</span>
                <span className="block font-mono text-[10px] text-ink-3">{item.hint}</span>
              </NavLink>
            ))}
          </nav>
          <div className="mb-4 grid grid-cols-2 gap-2 border-t border-rule pt-4">
            <Stat k="Due" v={due} />
            <Stat k="Forming" v={forming} />
          </div>
          <MetaNav />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-rule bg-paper/90 px-4 py-3 backdrop-blur lg:hidden">
            <div className="flex items-center justify-between">
              <Brand compact />
              <div className="flex gap-3 font-mono text-[11px] text-ink-3">
                <span>Due {due}</span>
                <span>Forming {forming}</span>
              </div>
            </div>
            <nav className="mt-3 flex gap-1 overflow-x-auto">
              {[...NAV, ...META].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    clsx(
                      'whitespace-nowrap rounded-sm px-2 py-1 text-[13px]',
                      isActive ? 'bg-paper-sunken' : 'text-ink-2',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </header>
          <main className="flex min-h-0 min-w-0 flex-1 flex-col">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

const Brand = ({ compact = false }: { compact?: boolean }) => (
  <NavLink to="/" className="flex items-start gap-2.5 text-ink">
    <Mark className="mt-0.5 h-6 w-6 text-bronze" />
    <span>
      <span className="serif block text-[22px] leading-none tracking-tight">Integrum</span>
      {!compact && (
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-mark text-ink-3">
          Form, then hold
        </span>
      )}
    </span>
  </NavLink>
)

const MetaNav = () => (
  <nav className="flex flex-col gap-1">
    {META.map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        className={({ isActive }) =>
          clsx(
            'px-2 py-1 font-mono text-[11px] uppercase tracking-wider',
            isActive ? 'text-bronze' : 'text-ink-3 hover:text-ink',
          )
        }
      >
        {item.label}
      </NavLink>
    ))}
  </nav>
)

const Stat = ({ k, v }: { k: string; v: number }) => (
  <div>
    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-3">{k}</div>
    <div className="serif text-2xl tabular leading-none">{v}</div>
  </div>
)
