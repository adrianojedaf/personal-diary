export function Header({formIsOpen, setFormIsOpen}) {

  function handleAddEntry() {
    setFormIsOpen(!formIsOpen);
  }

  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo">
          <svg className="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M6 7h4M6 12h12M6 17h8" />
          </svg>
        </span>
        <h1 className="header-title">Personal Diary</h1>
      </div>

      <button onClick={handleAddEntry} type="button" className="btn-primary">
        <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Entry
      </button>
    </header>
  )
}
