import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

export const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="font-mono text-[11px] uppercase tracking-mark text-ink-3">{children}</p>
)

export const Button = ({
  tone = 'ink',
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'ink' | 'bronze' | 'ghost' | 'paper'
}) => (
  <button
    className={clsx(
      'inline-flex items-center justify-center gap-2 rounded-sm px-3.5 py-2 text-[13.5px] tracking-wide transition disabled:opacity-40',
      tone === 'ink' && 'bg-ink text-paper-raised hover:bg-ink-2',
      tone === 'bronze' && 'bg-bronze text-paper-raised hover:bg-bronze-bright',
      tone === 'ghost' && 'text-ink-2 hover:bg-paper-sunken',
      tone === 'paper' && 'border border-rule bg-paper-raised text-ink hover:border-ink-4',
      className,
    )}
    {...props}
  >
    {children}
  </button>
)

export const Chip = ({
  children,
  tone = 'plain',
}: {
  children: ReactNode
  tone?: 'plain' | 'due' | 'form' | 'held'
}) => (
  <span
    className={clsx(
      'inline-flex items-center rounded-sm px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
      tone === 'plain' && 'bg-paper-sunken text-ink-2',
      tone === 'due' && 'bg-bronze-soft text-bronze',
      tone === 'form' && 'bg-sky-soft text-sky',
      tone === 'held' && 'bg-pine-soft text-pine',
    )}
  >
    {children}
  </span>
)

export const Panel = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => (
  <div className={clsx('paper-raised rounded-sm border border-rule p-5', className)}>{children}</div>
)

export const GraspBar = ({ value, label }: { value: number; label?: string }) => (
  <div className="min-w-0">
    {label && (
      <div className="mb-1 flex justify-between font-mono text-[10px] uppercase tracking-wider text-ink-3">
        <span>{label}</span>
        <span className="tabular">{Math.round(value * 100)}</span>
      </div>
    )}
    <div className="h-[3px] overflow-hidden rounded-full bg-paper-deep">
      <div
        className="h-full rounded-full bg-ink transition-all duration-500"
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </div>
  </div>
)
