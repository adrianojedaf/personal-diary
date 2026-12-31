export function EntryForm({formIsOpen, setFormIsOpen}) {
  let formContainerClass = formIsOpen
  ? 'modal-backdrop'
  : 'modal-backdrop hidden'

  function handleSaveEntry(e) {
    e.preventDefault();
    setFormIsOpen(!formIsOpen);
  }

  function handleCloseForm() {
    setFormIsOpen(!formIsOpen);
  }

  return (
    <div className={formContainerClass}>
      <div role="dialog" aria-modal="true" aria-labelledby="form-modal-title" className="modal-window">
        <div className="modal-header">
          <h2 id="form-modal-title" className="modal-title">Add Entry</h2>
          <button onClick={handleCloseForm} type="button" aria-label="Close" className="btn-close">
            <svg className="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form noValidate>
          <div className="entry-form-fields">
            <div className="entry-form-column">
              <div>
                <label htmlFor="title" className="field-label">Title</label>
                <input id="title" name="title" type="text" placeholder="Give the day a title" className="field-input" />
              </div>

              <div>
                <label htmlFor="date" className="field-label">Date</label>
                <input id="date" name="date" type="date" className="field-input" />
              </div>

              <div>
                <label htmlFor="image" className="field-label">Image URL</label>
                <input id="image" name="image" type="url" placeholder="https://" className="field-input" />
              </div>
            </div>

            <div className="entry-form-content">
              <label htmlFor="content" className="field-label">Content</label>
              <textarea id="content" name="content" placeholder="Write about your day..." className="field-textarea"></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn-primary" onClick={handleSaveEntry}>Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  )
}