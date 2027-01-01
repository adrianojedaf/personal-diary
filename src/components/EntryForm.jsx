import { useState } from 'react';


export function EntryForm({formIsOpen, setFormIsOpen, setEntries}) {
  const fieldsArr = JSON.parse(localStorage.getItem('entries')) ?? [];

  const formFields = {
    title: '',
    date: '',
    imageUrl: '',
    content: ''
  }

  const [fields, setFields] = useState(formFields);

  let formContainerClass = formIsOpen
  ? 'modal-backdrop'
  : 'modal-backdrop hidden'

  function handleSubmit(e) {
    e.preventDefault();

    if (fields.title.trim() !== '' && fields.date !== '' &&  fields.imageUrl.trim() !== '' &&  fields.content.trim() !== '') {
      fieldsArr.push({ ...fields, id: crypto.randomUUID() });
      fieldsArr.sort((a, b) => new Date(b.date) - new Date(a.date));
      setEntries(fieldsArr);
      localStorage.setItem('entries', JSON.stringify(fieldsArr))
      setFormIsOpen(!formIsOpen);
    }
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

        <form onSubmit={handleSubmit}>
          <div className="entry-form-fields">
            <div className="entry-form-column">
              <div>
                <label htmlFor="title" className="field-label">Title</label>
                <input value={fields.title} onChange={(e) => {setFields({...fields, [e.target.name]: e.target.value})}} id="title" name="title" type="text" placeholder="Give the day a title" className="field-input" />
              </div>

              <div>
                <label htmlFor="date" className="field-label">Date</label>
                <input value={fields.date} onChange={(e) => {setFields({...fields, [e.target.name]: e.target.value})}} id="date" name="date" type="date" className="field-input" />
              </div>

              <div>
                <label htmlFor="imageUrl" className="field-label">Image URL</label>
                <input value={fields.imageUrl} onChange={(e) => {setFields({...fields, [e.target.name]: e.target.value})}} id="imageUrl" name="imageUrl" type="url" placeholder="https://" className="field-input" />
              </div>
            </div>

            <div className="entry-form-content">
              <label htmlFor="content" className="field-label">Content</label>
              <textarea value={fields.content} onChange={(e) => {setFields({...fields, [e.target.name]: e.target.value})}} id="content" name="content" placeholder="Write about your day..." className="field-textarea"></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn-primary">Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  )
}