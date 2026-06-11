# 플랫랜드 · 독서모임 아카이브

8인 사내 독서모임 **플랫랜드**의 모든 기록을 영구히 누적·보존하는
살아있는 아카이브 웹사이트입니다. 책·투표·모임기록·토론·사진·평점·별·장소를
모두 **Supabase**에 저장해, 새로고침·재접속·다른 기기에서도 동일하게 보입니다.

## 기술 스택

- **프론트엔드**: React + Vite + TailwindCSS
- **백엔드/DB/인증/저장**: Supabase (Postgres · Auth · Storage · Realtime)
- **책 정보 자동연동**: 알라딘 OpenAPI 또는 네이버 책검색 API (Edge Function 경유)
- **AI 토론주제 생성**: Anthropic Claude API (Edge Function 경유)

> 모든 외부 API 키는 프론트엔드에 노출하지 않고 Supabase Edge Function의
> Secret으로 관리합니다.

## 디자인 시스템

- **색**: 따뜻한 아이보리/크림 배경 · 딥네이비(먹색) 포인트 · 골드 액센트 1개
- **타이포**: 제목 세리프(Nanum Myeongjo) · 본문 Pretendard
- **레이아웃**: 넉넉한 여백 · 옅은 그림자 · 책 표지 중심의 갤러리 미감 · 모바일 우선

## 로컬 실행

```bash
# 1) 의존성 설치
npm install

# 2) 환경변수 설정
cp .env.example .env
#   .env 를 열어 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 채우기

# 3) 개발 서버
npm run dev          # http://localhost:5173

# 4) 프로덕션 빌드
npm run build
npm run preview
```

> `.env`가 비어 있어도 앱은 뜨며, 화면 상단에 설정 안내 배너가 표시됩니다.
> (1단계 골격 확인용)

## 배포 (GitHub Pages)

`https://wonseop-kdn.github.io/flatland/` 로 배포됩니다.

- `claude/youthful-einstein-dlib5w` 브랜치에 푸시되면
  `.github/workflows/deploy.yml` 이 빌드 후 `gh-pages` 브랜치로 발행합니다.
- **최초 1회 설정**: 저장소 **Settings → Pages → Source** 를
  **`Deploy from a branch` → `gh-pages` / `(root)`** 로 지정하세요.
- (선택) Supabase 키를 실제로 붙이려면 저장소
  **Settings → Secrets and variables → Actions** 에
  `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 를 등록하세요.
  미등록 시에도 골격은 정상 배포됩니다.

> Vite `base` 가 프로덕션에서 `/flatland/` 로 설정되어 있고,
> SPA 딥링크를 위해 `404.html` 폴백을 생성합니다.

## 진행 단계

- [x] **1단계** — 프로젝트 셋업 · Supabase 연결 · 디자인 시스템 · 홈 골격
- [ ] **2단계** — Supabase 테이블 + RLS + 멤버/운영규칙/장르캘린더 데이터
- [ ] **3단계** — 투표(책 추천 자동연동 · 실시간 · 집계)
- [ ] **4단계** — 토론/모임기록 · 완독·참석·리볼빙 · 평점 · AI 토론주제
- [ ] **5단계** — 서재 아카이브 · 멤버 통계 · 별 리더보드
- [ ] **6단계** — 위시리스트 · 장소 지도 · 연간 결산

## 폴더 구조

```
src/
  components/
    layout/      Navbar · Footer · Layout
    ui/          Button · Card · Badge · SectionHeading (디자인 시스템)
    Logo.jsx     기하 도형 엠블럼
    BookCover.jsx 책 표지(자리표시 포함)
  lib/
    supabase.js  Supabase 클라이언트(단일 데이터 원천)
    constants.js 멤버·장르 캘린더·네비 등 정적 참고값
    date.js      D-day 등 날짜 유틸
  pages/
    Home.jsx     홈/대시보드
    Placeholder.jsx 단계별로 채워질 페이지 자리
```
