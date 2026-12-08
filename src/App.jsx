import "./App.css";
import DiscoverView from "./views/DiscoverView";
import HomeView from "./views/HomeView";
import { useState, useEffect } from "react";
import LibraryView from "./views/LibraryView";
import GuideView from "./views/GuideView";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SkipLink from "./components/SkipLink";

function getViewFromHash() {
  const hash = window.location.hash;
  switch (hash) {
    case "#discover":
      return "discover";
    case "#library":
      return "library";
    case "#guide":
      return "guide";
    case "#home":
      return "home";
    default:
      return "home";
  }
}

function App() {
  const [currentView, setcurrentView] = useState(getViewFromHash);
  const [savedBooks, setSavedBooks] = useState([]);
  const [readingNotes, setReadingNotes] = useState([]);
  useEffect(() => {
    function handleHashChange() {
      setcurrentView(getViewFromHash());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);
  useEffect(() => {
    const pageTitles = {
      home: "Home",
      discover: "Discover",
      library: "My Library",
      guide: "Reading Guide",
    };

    document.title = `${pageTitles[currentView]} | The Reading Room`;
  }, [currentView]);
  function handleToggleSavedBook(bookId) {
    setSavedBooks((previousBooks) => {
      const isSaved = previousBooks.some((book) => book.bookId === bookId);

      if (isSaved) {
        return previousBooks.filter((book) => book.bookId !== bookId);
      }

      return [
        ...previousBooks,
        {
          bookId: bookId,
          status: "want-to-read",
        },
      ];
    });
  }
  function handleAddNote(title, content) {
    const newNote = {
      id: crypto.randomUUID(),
      title: title,
      content: content,
    };

    setReadingNotes((previousNotes) => [...previousNotes, newNote]);
  }
  function handleRemoveNote(noteId) {
    setReadingNotes((previousNotes) =>
      previousNotes.filter((note) => note.id !== noteId),
    );
  }
  function handleUpdateReadingStatus(bookId, newStatus) {
    setSavedBooks((previousBooks) =>
      previousBooks.map((book) => {
        if (book.bookId === bookId) {
          return { ...book, status: newStatus };
        }
        return book;
      }),
    );
  }

  return (
    <>
      <SkipLink />
      <Header currentView={currentView} />
      <main id="main-content" className="main-content" tabIndex={-1}>
        {currentView === "home" && <HomeView />}
        {currentView === "discover" && (
          <DiscoverView
            savedBooks={savedBooks}
            onToggleSavedBook={handleToggleSavedBook}
          />
        )}
        {currentView === "library" && (
          <LibraryView
            savedBooks={savedBooks}
            onUpdateReadingStatus={handleUpdateReadingStatus}
            onToggleSavedBook={handleToggleSavedBook}
            readingNotes={readingNotes}
            onAddNote={handleAddNote}
            onRemoveNote={handleRemoveNote}
          />
        )}
        {currentView === "guide" && <GuideView />}
      </main>
      <Footer />
    </>
  );
}

export default App;
