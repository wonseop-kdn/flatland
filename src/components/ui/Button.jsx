const VARIANTS = {
  primary:
    'bg-ink text-cream-50 hover:bg-ink-700 shadow-soft focus-visible:ring-ink/40',
  gold: 'bg-gold text-white hover:bg-gold-dark shadow-soft focus-visible:ring-gold/40',
  outline:
    'border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/5 focus-visible:ring-ink/30',
  ghost: 'text-ink hover:bg-ink/5 focus-visible:ring-ink/20',
}

const SIZES = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
}

/**
 * 공통 버튼. `as` 로 링크 등 다른 엘리먼트로 렌더 가능.
 */
export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
