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
        <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z" />
        </svg>
        Add Entry
      </button>
    </header>
  )
}
