/**
 * 섹션 제목 — 골드 eyebrow + 세리프 타이틀 + 선택적 우측 액션.
 */
export default function SectionHeading({ eyebrow, title, action, className = '' }) {
  return (
    <div className={`mb-6 flex items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="mt-1.5 text-xl font-bold sm:text-2xl">{title}</h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
