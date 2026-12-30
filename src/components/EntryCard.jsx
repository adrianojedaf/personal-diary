// EntryCard.jsx — one entry, as it appears on the homepage. Yours to write.
//
// The marker below names a requirement from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads it.

// FR013 — Card layout.
// A single diary entry rendered as a card: its preview image, its date and its
// title. Clicking it is what opens the detail modal (FR014), so this component
// needs some way to say it was clicked.

export function EntryCard({imgSrc, title}) {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <>
      <button type="button" class="group relative aspect-video overflow-hidden sm:aspect-3/4 rounded-2xl bg-raised text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus sm:rounded-3xl">
        <img src={imgSrc} alt="" class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none" />

        <span class="absolute inset-x-0 bottom-0 bg-linear-to-t from-canvas/95 via-canvas/80 to-transparent px-4 pt-16 pb-4 sm:px-5 sm:pt-24 sm:pb-5">
          <span class="line-clamp-2 text-base leading-tight font-semibold tracking-tight text-balance sm:text-xl">{title}</span>
          <time datetime="2026-12-28" class="mt-1.5 flex items-center gap-1.5 text-xs text-soft sm:text-sm">
            <svg className="size-3.5 shrink-0 sm:size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v4M16 3v4M4 10h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
            </svg>
            {date}
          </time>
        </span>

        <span class="absolute inset-0 rounded-[inherit] inset-ring inset-ring-white/20 transition group-hover:inset-ring-2 group-hover:inset-ring-accent"></span>
        </button>
    </>
  )
}