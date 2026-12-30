export function EntryForm() {
  return (
    <div class="modal-backdrop">
      <div role="dialog" aria-modal="true" aria-labelledby="form-modal-title" class="modal-window">
        <div class="modal-header">
          <h2 id="form-modal-title" class="modal-title">Add Entry</h2>
          <button type="button" aria-label="Close" class="btn-close">
            <svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form novalidate>
          <div class="entry-form-fields">
            <div class="entry-form-column">
              <div>
                <label for="title" class="field-label">Title</label>
                <input id="title" name="title" type="text" placeholder="Give the day a title" class="field-input" />
              </div>

              <div>
                <label for="date" class="field-label">Date</label>
                <input id="date" name="date" type="date" class="field-input" />
              </div>

              <div>
                <label for="image" class="field-label">Image URL</label>
                <input id="image" name="image" type="url" placeholder="https://" class="field-input" />
              </div>
            </div>

            <div class="entry-form-content">
              <label for="content" class="field-label">Content</label>
              <textarea id="content" name="content" placeholder="What happened today?" class="field-textarea"></textarea>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-ghost">Cancel</button>
            <button type="submit" class="btn-primary">Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  )
}
