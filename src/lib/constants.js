// ─────────────────────────────────────────────────────────────
//  정적 참고 데이터.
//  ⚠️ 2단계에서 이 값들은 Supabase 테이블(members, genres 등)로
//  이관되어 단일 원천이 된다. 1단계 골격에서는 화면 구성을 위한
//  플레이스홀더로만 사용한다.
// ─────────────────────────────────────────────────────────────

// 플랫랜드 8인 멤버
export const MEMBERS = [
  '동언',
  '서현',
  '솔아',
  '예미',
  '솔민',
  '지훈',
  '원섭',
  '승현',
]

// 2026 연간 장르 캘린더 (1~12월) — 임시 예시값.
// 실제 값은 연초에 정해 Supabase genres 테이블에 입력한다.
export const GENRE_CALENDAR_2026 = [
  { month: 1, genre: '고전 문학' },
  { month: 2, genre: '과학·교양' },
  { month: 3, genre: '한국 소설' },
  { month: 4, genre: '에세이' },
  { month: 5, genre: '역사·문명' },
  { month: 6, genre: 'SF·판타지' },
  { month: 7, genre: '추리·스릴러' },
  { month: 8, genre: '철학·사상' },
  { month: 9, genre: '경제·경영' },
  { month: 10, genre: '시·희곡' },
  { month: 11, genre: '예술·디자인' },
  { month: 12, genre: '올해의 자유선택' },
]

// 역할 배지
export const ROLE_BADGES = {
  서기: { label: '서기', emoji: '✍️' },
  총무: { label: '총무', emoji: '💰' },
  사진: { label: '사진', emoji: '📷' },
  별담당: { label: '별담당', emoji: '⭐' },
}

// 사이트 전역 네비게이션
export const NAV_ITEMS = [
  { to: '/', label: '홈' },
  { to: '/vote', label: '투표' },
  { to: '/meetings', label: '토론·기록' },
  { to: '/library', label: '서재' },
  { to: '/members', label: '멤버' },
  { to: '/wishlist', label: '위시리스트' },
  { to: '/yearbook', label: '연간 결산' },
  { to: '/rules', label: '운영·규칙' },
  { to: '/admin', label: '관리자' },
]
