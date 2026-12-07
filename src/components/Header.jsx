import { useState, useRef } from "react";

function Header({ currentView }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuBottonRef = useRef(null);
  function handleMenuToggle() {
    setIsMenuOpen((previous) => !previous);
  }
  function handleNavClick() {
    if (isMenuOpen) {
      menuBottonRef.current?.focus();
      setIsMenuOpen(false);
    }
  }
  function handleKeyDown(event) {
    if (event.key === "Escape" && isMenuOpen) {
      menuBottonRef.current?.focus();
      setIsMenuOpen(false);
    }
  }
  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a
        className="site-brand"
        href="#home"
        onClick={() => setIsMenuOpen(false)}
      >
        The Reading Room
      </a>
      <button
        className="menu-toggle"
        type="button"
        ref={menuBottonRef}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={handleMenuToggle}
      >
        <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        Menu
      </button>
      <nav
        id="main-navigation"
        className={`site-nav ${isMenuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        <ul className="nav-list">
          <li>
            <a
              href="#home"
              aria-current={currentView === "home" ? "page" : undefined}
              onClick={handleNavClick}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#discover"
              aria-current={currentView === "discover" ? "page" : undefined}
              onClick={handleNavClick}
            >
              Discover
            </a>
          </li>

          <li>
            <a
              href="#library"
              aria-current={currentView === "library" ? "page" : undefined}
              onClick={handleNavClick}
            >
              My Library
            </a>
          </li>

          <li>
            <a
              href="#guide"
              aria-current={currentView === "guide" ? "page" : undefined}
              onClick={handleNavClick}
            >
              Reading Guide
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;
