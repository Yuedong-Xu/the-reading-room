function BookCard({ book, isSaved, onToggleSavedBook, children }) {
  return (
    <article className="book-card">
      <div className="book-cover" data-genre={book.genre} aria-hidden="true">
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </div>
      <div className="book-details">
        <p className="book-genre">{book.genre}</p>
        <h3>{book.title}</h3>
        <p className="book-author">
          {book.author} · {book.year}
        </p>
        <p className="book-description">{book.description}</p>
        {children}
        {onToggleSavedBook && (
          <button
            className="book-action"
            type="button"
            onClick={() => onToggleSavedBook(book.id)}
            aria-label={`${isSaved ? "Remove from library" : "Add to library"}: ${book.title}`}
          >
            {isSaved ? "Remove from library" : "Add to library"}
          </button>
        )}
      </div>
    </article>
  );
}
export default BookCard;
