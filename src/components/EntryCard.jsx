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
      <button type="button" className="entry-card group">
        <img src={imgSrc} alt="" className="entry-card-image" />

        <span className="entry-card-caption">
          <span className="entry-card-title">{title}</span>
          <time dateTime="2026-12-28" className="entry-card-date">
            <svg className="entry-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v4M16 3v4M4 10h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
            </svg>
            {date}
          </time>
        </span>

        <span className="entry-card-border"></span>
        </button>
    </>
  )
}