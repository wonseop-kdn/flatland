import Logo from '../Logo'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/5 bg-cream-200/40">
      <div className="container-page flex flex-col items-center gap-4 py-10 text-center">
        <Logo size={28} withWordmark={false} />
        <p className="max-w-md text-sm leading-relaxed text-ink/55">
          플랫랜드는 8인 사내 독서모임의 모든 기록을 영구히 누적·보존하는
          살아있는 아카이브입니다.
        </p>
        <p className="text-xs text-ink/40">
          © {new Date().getFullYear()} Flatland Reading Club · Archive
        </p>
      </div>
    </footer>
  )
}
