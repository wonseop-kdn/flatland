import { isSupabaseConfigured } from '../lib/supabase'

/**
 * Supabase 환경변수가 비어 있을 때만 보이는 안내 배너.
 * 키를 채우면 사라진다. (1단계 골격 점검용)
 */
export default function EnvNotice() {
  if (isSupabaseConfigured) return null

  return (
    <div className="border-b border-gold/20 bg-gold/10">
      <div className="container-page flex flex-wrap items-center gap-x-2 gap-y-1 py-2.5 text-xs text-gold-dark">
        <span className="font-semibold">⚙️ 설정 필요</span>
        <span className="text-ink/70">
          Supabase 환경변수가 비어 있습니다.
          <code className="mx-1 rounded bg-white/60 px-1.5 py-0.5">.env.example</code>
          을 복사해
          <code className="mx-1 rounded bg-white/60 px-1.5 py-0.5">.env</code>
          를 채워주세요. (지금은 화면 골격만 표시됩니다)
        </span>
      </div>
    </div>
  )
}
