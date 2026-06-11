/**
 * 플랫랜드 미니멀 엠블럼 — 다차원 기하 도형(사각형·삼각형 라인아트).
 * size 로 크기 조절, withWordmark 로 워드마크 표시 여부 결정.
 */
export default function Logo({ size = 32, withWordmark = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="12"
          y="12"
          width="40"
          height="40"
          rx="2"
          stroke="currentColor"
          strokeWidth="2.5"
          className="text-ink"
        />
        <path
          d="M32 12 L52 52 L12 52 Z"
          stroke="#B89150"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 12 L52 52"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.45"
          className="text-ink"
        />
        <circle cx="32" cy="38" r="3" fill="#B89150" />
      </svg>
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-lg font-extrabold tracking-tight text-ink">
            플랫랜드
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.25em] text-gold">
            Flatland
          </span>
        </span>
      )}
    </span>
  )
}
