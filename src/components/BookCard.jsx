function BookCard({ book }) {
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
      </div>
    </article>
  );
}
export default BookCard;
