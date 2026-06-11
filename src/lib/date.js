// 모임 D-day 계산 유틸 (KST 기준, 자정 단위로 비교)
export function daysUntil(dateStr) {
  if (!dateStr) return null
  const target = new Date(dateStr)
  const now = new Date()
  const t = new Date(target.getFullYear(), target.getMonth(), target.getDate())
  const n = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const diffMs = t.getTime() - n.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

// D-day 라벨: D-3 / D-DAY / D+2
export function ddayLabel(dateStr) {
  const d = daysUntil(dateStr)
  if (d === null) return ''
  if (d === 0) return 'D-DAY'
  return d > 0 ? `D-${d}` : `D+${Math.abs(d)}`
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function formatKoreanDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})`
}
