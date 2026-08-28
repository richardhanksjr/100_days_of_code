export const Mark = ({ className = 'h-7 w-7' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden>
    <rect x="3" y="3" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <path d="M16 3v26M3 16h26" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="16" cy="16" r="3.1" fill="currentColor" />
  </svg>
)

export const IconMic = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" />
  </svg>
)

export const IconArrow = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
