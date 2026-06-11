import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'

/**
 * 라우팅 골격.
 * 1단계에서는 홈만 실제로 구현하고, 나머지 페이지는 단계별로
 * 채워나갈 자리(Placeholder)로 둔다.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="/vote"
          element={
            <Placeholder
              eyebrow="3단계"
              title="투표"
              desc="그 달 장르로 투표방을 만들고, 책 추천 등록(자동연동)·24시간 투표·실시간 집계를 진행합니다."
            />
          }
        />
        <Route
          path="/meetings"
          element={
            <Placeholder
              eyebrow="4단계"
              title="토론 · 모임기록"
              desc="토론 시작/종료, AI 추천 토론주제, 사진·장소 기록, 평점(최고·최저 제외 평균), 완독·참석·리볼빙을 다룹니다."
            />
          }
        />
        <Route
          path="/library"
          element={
            <Placeholder
              eyebrow="5단계"
              title="서재 아카이브"
              desc="읽은 책 전체를 표지 그리드로. 장르·연도·평점 필터, 표지 클릭 시 해당 모임기록으로 이동합니다."
            />
          }
        />
        <Route
          path="/members"
          element={
            <Placeholder
              eyebrow="5단계"
              title="멤버"
              desc="8인 프로필·역할배지, 개인 통계(완독률·누적 별·추천 책·평점 경향), 연말 별 리더보드."
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <Placeholder
              eyebrow="6단계"
              title="위시리스트"
              desc="읽고 싶은 책을 쌓아두는 공간. 책 자동연동·추천자·한줄이유를 기록합니다."
            />
          }
        />
        <Route
          path="/yearbook"
          element={
            <Placeholder
              eyebrow="6단계"
              title="연간 결산"
              desc="연도별 읽은 책 수, 평균 평점, 최고 평점 책, 최다 추천자, 완독률 추이, 가본 장소 수를 자동 요약합니다."
            />
          }
        />
        <Route
          path="/rules"
          element={
            <Placeholder
              eyebrow="2단계"
              title="운영 · 규칙"
              desc="2026 운영방침(벌금·독서 리볼빙·천장제·별스티커·진행루틴)과 연간 장르 캘린더."
            />
          }
        />
        <Route
          path="/admin"
          element={
            <Placeholder
              eyebrow="관리자"
              title="관리자"
              desc="투표 생성·시작·마감, 멤버 관리, 모임 일정 등록, 데이터 점검."
            />
          }
        />
        <Route
          path="*"
          element={
            <Placeholder
              eyebrow="404"
              title="페이지를 찾을 수 없어요"
              desc="주소를 다시 확인해주세요. 홈으로 돌아가 둘러볼 수 있습니다."
            />
          }
        />
      </Route>
    </Routes>
  )
}
