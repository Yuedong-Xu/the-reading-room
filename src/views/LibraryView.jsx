import { useRef } from "react";
import BookCard from "../components/BookCard.jsx";
import { books } from "../data/books.js";
import ReadingJournal from "../components/ReadingJournal.jsx";
function LibraryView({
  savedBooks,
  onUpdateReadingStatus,
  onToggleSavedBook,
  readingNotes,
  onAddNote,
  onRemoveNote,
}) {
  const collectionHeadingRef = useRef(null);

  const libraryBooks = books.filter((book) =>
    savedBooks.some((savedBook) => savedBook.bookId === book.id),
  );

  const wantToReadCount = savedBooks.filter(
    (book) => book.status === "want-to-read",
  ).length;

  const readingCount = savedBooks.filter(
    (book) => book.status === "reading",
  ).length;

  const completedCount = savedBooks.filter(
    (book) => book.status === "completed",
  ).length;

  function handleRemoveBook(bookId) {
    collectionHeadingRef.current?.focus();
    onToggleSavedBook(bookId);
  }

  return (
    <div className="library-view">
      <header className="page-intro">
        <p className="eyebrow">Your reading space</p>

        <h1>My Library</h1>

        <p className="section-description">
          Keep the stories you love and make room for the ones you have yet to
          discover.
        </p>
      </header>

      <section className="reading-overview">
        <h2>Reading overview</h2>

        <dl className="reading-stats">
          <div className="stat-card">
            <dt>Total books</dt>
            <dd>{savedBooks.length}</dd>
          </div>

          <div className="stat-card">
            <dt>Want to read</dt>
            <dd>{wantToReadCount}</dd>
          </div>

          <div className="stat-card">
            <dt>Currently reading</dt>
            <dd>{readingCount}</dd>
          </div>

          <div className="stat-card">
            <dt>Completed</dt>
            <dd>{completedCount}</dd>
          </div>
        </dl>
      </section>

      <section className="book-results">
        <h2 ref={collectionHeadingRef} tabIndex={-1}>
          Your collection
        </h2>

        <p className="results-count" role="status">
          {libraryBooks.length} {libraryBooks.length === 1 ? "book" : "books"}{" "}
          saved
        </p>

        {libraryBooks.length > 0 ? (
          <ul className="book-grid">
            {libraryBooks.map((book) => {
              const savedBook = savedBooks.find(
                (item) => item.bookId === book.id,
              );

              return (
                <li key={book.id}>
                  <BookCard
                    book={book}
                    isSaved={true}
                    onToggleSavedBook={handleRemoveBook}
                  >
                    <div className="form-field reading-status">
                      <label htmlFor={`status-${book.id}`}>
                        Reading status for {book.title}
                      </label>

                      <select
                        id={`status-${book.id}`}
                        value={savedBook.status}
                        onChange={(event) =>
                          onUpdateReadingStatus(book.id, event.target.value)
                        }
                      >
                        <option value="want-to-read">Want to read</option>

                        <option value="reading">Currently reading</option>

                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </BookCard>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="empty-state">
            <h3>Your library is empty.</h3>

            <p>Discover books and start building your personal collection.</p>

            <a className="empty-state-link" href="#discover">
              Explore books
            </a>
          </div>
        )}
      </section>
      <ReadingJournal
        readingNotes={readingNotes}
        onAddNote={onAddNote}
        onRemoveNote={onRemoveNote}
      />
    </div>
  );
}

export default LibraryView;
