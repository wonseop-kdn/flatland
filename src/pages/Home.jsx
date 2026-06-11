import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import SectionHeading from '../components/ui/SectionHeading'
import BookCover from '../components/BookCover'
import { ddayLabel, formatKoreanDate } from '../lib/date'
import {
  SAMPLE_THIS_MONTH_BOOK,
  SAMPLE_NEXT_MEETING,
  SAMPLE_ACTIVE_VOTE,
  SAMPLE_AI_TOPICS,
  SAMPLE_RECENT_PHOTOS,
} from '../lib/sampleData'

export default function Home() {
  const book = SAMPLE_THIS_MONTH_BOOK
  const meeting = SAMPLE_NEXT_MEETING
  const vote = SAMPLE_ACTIVE_VOTE

  return (
    <div className="container-page py-10 sm:py-14">
      {/* ── 진행중 투표 배너 ── */}
      {vote?.active && <VoteBanner vote={vote} />}

      {/* ── 이번 달 선정도서 히어로 ── */}
      <section className="mt-8">
        <Card className="overflow-hidden">
          <div className="grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[220px_1fr]">
            <div className="mx-auto w-40 md:w-full md:max-w-[220px]">
              <BookCover
                title={book.title}
                author={book.author}
                coverUrl={book.cover_url}
              />
            </div>
            <div>
              <span className="eyebrow">이번 달의 책</span>
              <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
                {book.title}
              </h1>
              <p className="mt-2 text-lg text-ink/70">{book.author}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="gold">{book.genre}</Badge>
                {book.publisher && <Badge tone="outline">{book.publisher}</Badge>}
                {book.pub_year && <Badge tone="outline">{book.pub_year}</Badge>}
                {book.pages && <Badge tone="outline">{book.pages}쪽</Badge>}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button as={Link} to="/meetings" variant="primary">
                  토론 · 모임기록 보기
                </Button>
                <Button as={Link} to="/library" variant="outline">
                  서재 둘러보기
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* ── 다음 모임 D-day 배너 ── */}
      <section className="mt-6">
        <DdayBanner meeting={meeting} />
      </section>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        {/* ── 전날 발제된 토론주제 미리보기 ── */}
        <section>
          <SectionHeading
            eyebrow="어제의 발제"
            title="토론주제 미리보기"
            action={
              <Button as={Link} to="/meetings" variant="ghost" size="sm">
                전체 보기 →
              </Button>
            }
          />
          <Card className="p-6">
            <ul className="space-y-4">
              {SAMPLE_AI_TOPICS.map((topic, i) => (
                <li key={i} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs font-bold text-gold-dark">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed text-ink/80">{topic}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-ink/5 pt-4 text-xs text-ink/40">
              AI가 책 정보를 바탕으로 제안한 토론주제입니다. (4단계에서 실제 생성)
            </p>
          </Card>
        </section>

        {/* ── 최근 모임 사진 미리보기 ── */}
        <section>
          <SectionHeading
            eyebrow="기록"
            title="최근 모임 사진"
            action={
              <Button as={Link} to="/library" variant="ghost" size="sm">
                아카이브 →
              </Button>
            }
          />
          <div className="grid grid-cols-2 gap-3">
            {SAMPLE_RECENT_PHOTOS.map((photo) => (
              <Card
                key={photo.id}
                className="group overflow-hidden p-0"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-cream-300/50">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-ink/25"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="8.5" cy="10" r="1.5" />
                    <path d="M21 16l-5-5L5 19" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="px-3.5 py-2.5">
                  <p className="truncate text-sm font-medium text-ink">{photo.place}</p>
                  <p className="text-xs text-ink/45">{photo.date}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

/* ── 진행중 투표 배너 ── */
function VoteBanner({ vote }) {
  return (
    <Link
      to="/vote"
      className="group flex flex-wrap items-center justify-between gap-4 rounded-xl2 bg-ink px-6 py-4 text-cream-50 shadow-card transition-transform hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-3">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
        </span>
        <span className="font-medium">
          <span className="text-gold-light">{vote.genre}</span> 투표가 진행 중이에요 ·
          후보 {vote.candidate_count}권 · 마감까지 {vote.ends_in_hours}시간
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-white">
        투표하러 가기 →
      </span>
    </Link>
  )
}

/* ── 다음 모임 D-day 배너 ── */
function DdayBanner({ meeting }) {
  const completion = Math.round(
    (meeting.finished_count / meeting.total_members) * 100
  )
  return (
    <Card className="flex flex-wrap items-center gap-x-8 gap-y-5 p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl2 bg-ink text-cream-50">
          <span className="text-lg font-extrabold leading-none">
            {ddayLabel(meeting.date)}
          </span>
        </div>
        <div>
          <span className="eyebrow">다음 모임</span>
          <p className="mt-1 font-serif text-lg font-bold text-ink">
            {formatKoreanDate(meeting.date)}
          </p>
          <p className="text-sm text-ink/60">📍 {meeting.place}</p>
        </div>
      </div>

      <div className="min-w-[180px] flex-1">
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <span className="text-ink/60">완독 현황</span>
          <span className="font-semibold text-ink">
            {meeting.finished_count}/{meeting.total_members}명 · {completion}%
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-cream-300/70">
          <div
            className="h-full rounded-full bg-gold transition-all"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>
    </Card>
  )
}
