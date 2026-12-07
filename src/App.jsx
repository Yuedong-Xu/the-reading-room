import "./App.css";
import DiscoverView from "./views/DiscoverView";
import HomeView from "./views/HomeView";
import { useState, useEffect } from "react";
import LibraryView from "./views/LibraryView";
import GuideView from "./views/GuideView";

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
  useEffect(() => {
    function handleHashChange() {
      setcurrentView(getViewFromHash());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <>
      <nav>
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#discover">Discover</a>
          </li>
          <li>
            <a href="#library">My Library</a>
          </li>
          <li>
            <a href="#guide">Reading Guide</a>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        {currentView === "home" && <HomeView />}
        {currentView === "discover" && <DiscoverView />}
        {currentView === "library" && <LibraryView />}
        {currentView === "guide" && <GuideView />}
      </main>
    </>
  );
}

export default App;
