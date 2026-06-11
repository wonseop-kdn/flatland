const TONES = {
  ink: 'bg-ink/8 text-ink',
  gold: 'bg-gold/15 text-gold-dark',
  outline: 'border border-ink/15 text-ink/70',
  live: 'bg-gold text-white',
}

/**
 * 작은 라벨/배지 — 장르, 상태, 역할 등에 사용.
 */
export default function Badge({ tone = 'ink', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
