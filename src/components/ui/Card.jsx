/**
 * 카드형 정보 디자인의 기본 컨테이너 — 옅은 그림자 + 넉넉한 패딩.
 */
export default function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`rounded-xl2 border border-ink/5 bg-cream-50 shadow-soft ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
