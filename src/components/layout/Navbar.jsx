import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../Logo'
import { NAV_ITEMS } from '../../lib/constants'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-ink text-cream-50'
        : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream-100/85 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} aria-label="플랫랜드 홈">
          <Logo size={30} />
        </Link>

        {/* 데스크탑 네비 */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* 모바일 토글 */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
          aria-label="메뉴 열기"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* 모바일 메뉴 */}
      {open && (
        <div className="border-t border-ink/5 bg-cream-100 lg:hidden">
          <div className="container-page grid grid-cols-2 gap-1.5 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
