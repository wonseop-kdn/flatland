import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import EnvNotice from '../EnvNotice'

/**
 * 전역 레이아웃 — 네비 + 본문 아웃렛 + 푸터.
 */
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100">
      <Navbar />
      <EnvNotice />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
