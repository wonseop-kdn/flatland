/**
 * 책 표지. cover_url 이 없으면 제목·저자로 우아한 자리표시 표지를 그린다.
 * 서재 갤러리의 주인공이 되도록 비율(2:3)과 그림자를 신경 썼다.
 */
export default function BookCover({ title, author, coverUrl, className = '' }) {
  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-md shadow-book ring-1 ring-ink/10 ${className}`}
    >
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={`${title} 표지`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-ink p-4 text-cream-50">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
            Flatland
          </span>
          <div>
            <p className="font-serif text-base font-bold leading-snug line-clamp-4">
              {title}
            </p>
            {author && (
              <p className="mt-2 text-[11px] text-cream-200/80">{author}</p>
            )}
          </div>
          <span className="h-px w-8 bg-gold" />
        </div>
      )}
    </div>
  )
}
