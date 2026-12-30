export function Header() {
  return (
    <header class="mx-auto flex h-20 max-w-[86rem] items-center justify-between px-5 sm:h-24 sm:px-8">
      <div class="flex items-center gap-3">
        <span class="grid size-8 place-items-center rounded-[10px] bg-accent text-on-accent">
          <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
            <path d="M6 7h4M6 12h12M6 17h8" />
          </svg>
        </span>
        <h1 class="text-lg font-semibold tracking-tight">Personal Diary</h1>
      </div>

      <button type="button" class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[15px] font-semibold text-on-accent transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">
        <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Entry
      </button>
    </header>
  )
}
