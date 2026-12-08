import BookCard from "../components/BookCard.jsx";
import { books } from "../data/books.js";
import { useState } from "react";

function DiscoverView({ savedBooks, onToggleSavedBook }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(normalizedSearch) ||
      book.author.toLowerCase().includes(normalizedSearch);

    const matchesGenre =
      selectedGenre === "all" || book.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });
  function handleReset() {
    setSearchTerm("");
    setSelectedGenre("all");
  }
  return (
    <div className="discover-view">
      <header className="page-intro">
        <p className="eyebrow">The collection</p>

        <h1>Discover your next read.</h1>

        <p className="section-description">
          Explore timeless stories and find a book worth getting lost in.
        </p>
      </header>
      <div className="search-controls">
        <div className="form-field">
          <label htmlFor="book-search">Search books</label>

          <input
            id="book-search"
            type="search"
            placeholder="Search by title or author"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="genre-filter">Genre</label>
          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={(event) => setSelectedGenre(event.target.value)}
          >
            <option value="all">All genres</option>
            <option value="Literary Fiction">Literary Fiction</option>
            <option value="Fantasy & Gothic">Fantasy &amp; Gothic</option>
            <option value="Mystery">Mystery</option>
            <option value="Adventure">Adventure</option>
          </select>
        </div>
        <button className="reset-button" type="button" onClick={handleReset}>
          Reset filters
        </button>
      </div>

      <section className="book-results">
        <h2>Explore the collection</h2>

        <p className="results-count" role="status">
          {filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"}{" "}
          found
        </p>

        {filteredBooks.length > 0 ? (
          <ul className="book-grid">
            {filteredBooks.map((book) => (
              <li key={book.id}>
                <BookCard
                  book={book}
                  isSaved={savedBooks.some(
                    (savedBook) => savedBook.bookId === book.id,
                  )}
                  onToggleSavedBook={onToggleSavedBook}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <h3>No books found</h3>
            <p>Try a different title, author, or genre.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default DiscoverView;
