import { useRef, useState, useId } from "react";

function ReadingJournal({ readingNotes, onAddNote, onRemoveNote }) {
  const dialogRef = useRef(null);
  const addNoteButtonRef = useRef(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [titleTouched, setTitleTouched] = useState(false);
  const [contentTouched, setContentTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();
  const titleError =
    (titleTouched || submitted) && !title.trim()
      ? "Please enter a note title."
      : "";
  const contentError =
    (contentTouched || submitted) && !content.trim()
      ? "Please enter a reading note."
      : "";
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!title.trim() || !content.trim()) {
      return;
    }
    onAddNote(title.trim(), content.trim());
    dialogRef.current.close();
  }
  function handleOpenDialog() {
    setTitle("");
    setContent("");

    setTitleTouched(false);
    setContentTouched(false);
    setSubmitted(false);

    dialogRef.current.showModal();
  }
  function handleDeleteNote(noteId) {
    addNoteButtonRef.current.focus();
    onRemoveNote(noteId);
  }
  return (
    <section className="reading-journal">
      <h2>Reading Journal</h2>
      <p className="section-description">
        Capture your thoughts, favorite passages, and reflections on the books
        you read.
      </p>
      <button
        className="journal-button"
        type="button"
        ref={addNoteButtonRef}
        onClick={handleOpenDialog}
      >
        Add a reading note
      </button>
      <dialog
        className="journal-dialog"
        ref={dialogRef}
        aria-labelledby="journal-dialog-title"
      >
        <h2 id="journal-dialog-title">Add a reading note</h2>

        <p>Write down something worth remembering.</p>

        <form className="journal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor={`${formId}-title`}>Note title (required)</label>

            <input
              id={`${formId}-title`}
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onBlur={() => setTitleTouched(true)}
              aria-invalid={Boolean(titleError)}
              aria-describedby={`${formId}-title-error`}
              required
            />
            <p
              className="form-error"
              id={`${formId}-title-error`}
              aria-live="polite"
            >
              {titleError}
            </p>
          </div>

          <div className="form-field">
            <label htmlFor={`${formId}-content`}>Your note (required)</label>

            <textarea
              id={`${formId}-content`}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              onBlur={() => setContentTouched(true)}
              rows={5}
              aria-invalid={Boolean(contentError)}
              aria-describedby={`${formId}-content-error`}
              required
            />
            <p
              className="form-error"
              id={`${formId}-content-error`}
              aria-live="polite"
            >
              {contentError}
            </p>
          </div>

          <div className="journal-actions">
            <button
              className="journal-button"
              type="button"
              onClick={() => dialogRef.current.close()}
            >
              Cancel
            </button>

            <button className="journal-button" type="submit">
              Save note
            </button>
          </div>
        </form>
      </dialog>
      <p className="journal-count" role="status">
        {readingNotes.length}{" "}
        {readingNotes.length === 1 ? "reading note" : "reading notes"}
      </p>

      {readingNotes.length === 0 ? (
        <p>No reading notes yet. Add your first note to get started.</p>
      ) : (
        <ul className="journal-list">
          {readingNotes.map((note) => (
            <li className="journal-note" key={note.id}>
              <h3>{note.title}</h3>

              <p className="journal-note-content">{note.content}</p>

              <button
                className="journal-button"
                type="button"
                aria-label={`Delete note: ${note.title}`}
                onClick={() => handleDeleteNote(note.id)}
              >
                Delete note
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="journal-storage-note">
        Notes are saved for the current visit and reset when the page is
        reloaded.
      </p>
    </section>
  );
}
export default ReadingJournal;
