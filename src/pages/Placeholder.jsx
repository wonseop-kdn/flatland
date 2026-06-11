import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

/**
 * 아직 구현되지 않은 페이지 자리. 어느 단계에서 채워질지 안내한다.
 */
export default function Placeholder({ eyebrow, title, desc }) {
  return (
    <div className="container-page py-20">
      <div className="mx-auto max-w-xl text-center">
        <Badge tone="gold">{eyebrow}</Badge>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <p className="mt-4 leading-relaxed text-ink/60">{desc}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button as={Link} to="/" variant="outline">
            ← 홈으로
          </Button>
        </div>
        <p className="mt-10 text-xs text-ink/35">
          이 화면은 다음 단계에서 실제 기능으로 채워집니다.
        </p>
      </div>
    </div>
  )
}
