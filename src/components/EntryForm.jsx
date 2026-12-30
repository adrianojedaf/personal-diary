export function EntryForm() {
  return (
    <div class="fixed inset-0 z-20 grid items-end justify-items-center bg-canvas/75 backdrop-blur-xl sm:place-items-center sm:p-6">
      <div role="dialog" aria-modal="true" aria-labelledby="form-modal-title" class="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-hairline bg-surface shadow-2xl sm:max-w-4xl sm:rounded-3xl">
        <div class="flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
          <h2 id="form-modal-title" class="text-2xl font-semibold tracking-tight">Add Entry</h2>
          <button type="button" aria-label="Close" class="grid size-11 shrink-0 place-items-center rounded-full bg-raised text-ink transition hover:bg-hairline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">
            <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form novalidate>
          <div class="grid gap-5 px-5 pt-5 pb-7 sm:px-8 md:grid-cols-2 md:gap-8">
            <div class="flex flex-col gap-5">
              <div>
                <label for="title" class="block text-sm font-semibold">Title</label>
                <input id="title" name="title" type="text" placeholder="Give the day a title" class="mt-2 h-12 w-full rounded-xl border border-field bg-canvas px-4 text-base placeholder:text-soft hover:border-soft focus-visible:outline-2 focus-visible:outline-focus aria-invalid:border-danger" />
              </div>

              <div>
                <label for="date" class="block text-sm font-semibold">Date</label>
                <input id="date" name="date" type="date" class="mt-2 h-12 w-full rounded-xl border border-field bg-canvas px-4 text-base placeholder:text-soft hover:border-soft focus-visible:outline-2 focus-visible:outline-focus aria-invalid:border-danger" />
              </div>

              <div>
                <label for="image" class="block text-sm font-semibold">Image URL</label>
                <input id="image" name="image" type="url" placeholder="https://" class="mt-2 h-12 w-full rounded-xl border border-field bg-canvas px-4 text-base placeholder:text-soft hover:border-soft focus-visible:outline-2 focus-visible:outline-focus aria-invalid:border-danger" />
              </div>
            </div>

            <div class="flex flex-col">
              <label for="content" class="block text-sm font-semibold">Content</label>
              <textarea id="content" name="content" placeholder="What happened today?" class="mt-2 min-h-28 w-full flex-1 resize-none rounded-xl border border-field bg-canvas px-4 py-3 text-base placeholder:text-soft hover:border-soft focus-visible:outline-2 focus-visible:outline-focus aria-invalid:border-danger md:min-h-61"></textarea>
            </div>
          </div>

          <div class="flex items-center justify-end gap-2 border-t border-hairline px-5 py-4 sm:px-8">
            <button type="button" class="inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold text-ink transition hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">Cancel</button>
            <button type="submit" class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[15px] font-semibold text-on-accent transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  )
}
