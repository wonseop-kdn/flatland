import { createClient } from '@supabase/supabase-js'

// ─────────────────────────────────────────────────────────────
//  Supabase 클라이언트 — 이 프로젝트의 단일 데이터 원천
//  (single source of truth). 모든 데이터는 여기를 통해 읽고 쓴다.
//  값은 .env 에서 주입한다 (.env.example 참고).
// ─────────────────────────────────────────────────────────────
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 키가 없으면 개발 중에 바로 알아챌 수 있도록 경고만 남기고
// 앱은 계속 떠 있게 한다(1단계 골격 단계에서 화면 확인용).
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  // eslint-disable-next-line no-console
  console.warn(
    '[flatland] Supabase 환경변수가 비어 있습니다. .env.example 을 복사해 .env 를 채워주세요.'
  )
}

// 환경변수가 비어 있어도 createClient 가 throw 하지 않도록 안전한 더미값을 사용.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  }
)
