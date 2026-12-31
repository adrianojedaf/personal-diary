export function Header() {
  return (
    <header class="header">
      <div class="header-brand">
        <span class="header-logo">
          <svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
            <path d="M6 7h4M6 12h12M6 17h8" />
          </svg>
        </span>
        <h1 class="header-title">Personal Diary</h1>
      </div>

      <button type="button" class="btn-primary">
        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Entry
      </button>
    </header>
  )
}
