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
      <SkipLink />
      <Header currentView={currentView} />
      <main id="main-content" className="main-content" tabIndex={-1}>
        {currentView === "home" && <HomeView />}
        {currentView === "discover" && <DiscoverView />}
        {currentView === "library" && <LibraryView />}
        {currentView === "guide" && <GuideView />}
      </main>
      <Footer />
    </>
  );
}

export default App;
