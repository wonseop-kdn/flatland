// ─────────────────────────────────────────────────────────────
//  1단계 홈 화면 골격용 샘플 데이터.
//  ⚠️ 모두 자리표시용 더미값이다. 3~6단계에서 Supabase 쿼리
//  (votes / books / meetings / ...) 결과로 교체된다.
// ─────────────────────────────────────────────────────────────

// 다음 모임 (D-day 배너용) — 오늘 기준 가까운 미래 날짜로 계산
const _today = new Date()
const _nextMeeting = new Date(_today)
_nextMeeting.setDate(_today.getDate() + 9)

export const SAMPLE_THIS_MONTH_BOOK = {
  title: '플랫랜드',
  author: '에드윈 A. 애벗',
  publisher: '문예출판사',
  pub_year: 1884,
  pages: 152,
  cover_url: null, // 자동연동 전에는 표지 자리표시
  genre: '고전 문학',
}

export const SAMPLE_NEXT_MEETING = {
  date: _nextMeeting.toISOString(),
  place: '성수동 책방 그래픽',
  finished_count: 5,
  total_members: 8,
}

export const SAMPLE_ACTIVE_VOTE = {
  active: true,
  genre: '과학·교양',
  candidate_count: 6,
  ends_in_hours: 18,
}

export const SAMPLE_AI_TOPICS = [
  '우리가 인식하는 ‘차원’의 한계는 사회적 편견과 어떻게 닮아 있는가?',
  '더 높은 차원의 진실을 본 사람은, 그것을 증명할 수 없을 때 침묵해야 할까 외쳐야 할까?',
  '평등을 명분으로 한 규율과 개인의 자유 중 무엇이 먼저인가?',
]

export const SAMPLE_RECENT_PHOTOS = [
  { id: 1, place: '연남동 북카페', date: '2026-05-14' },
  { id: 2, place: '광화문 교보문고', date: '2026-04-09' },
  { id: 3, place: '망원동 한강', date: '2026-03-12' },
  { id: 4, place: '성수 카페 어니언', date: '2026-02-13' },
]
