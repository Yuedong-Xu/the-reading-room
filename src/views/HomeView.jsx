import BookCard from "../components/BookCard";
import { books } from "../data/books.js";

function HomeView() {
  const featuredBooks = books.filter((book) => book.featured);
  return (
    <div className="home-view">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A space for readers</p>

          <h1>A little more time for good books.</h1>

          <p className="hero-description">
            Discover timeless stories, build your personal library, and make
            reading a meaningful part of your everyday life.
          </p>

          <div className="hero-actions">
            <a className="hero-cta" href="#discover">
              Discover books
            </a>

            <a className="hero-secondary-link" href="#guide">
              Explore the reading guide
            </a>
          </div>
        </div>
        <img
          className="hero-image"
          src={`${import.meta.env.BASE_URL}images/reading-room.jpg`}
          alt=""
        />
      </section>
      <section className="featured-books">
        <h2>From our shelves</h2>

        <p className="section-description">
          A few timeless stories to begin your reading journey.
        </p>

        <ul className="book-grid">
          {featuredBooks.map((book) => (
            <li key={book.id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default HomeView;
