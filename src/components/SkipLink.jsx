function SkipLink() {
  function handleSkip(event) {
    event.preventDefault();
    const mainContent = document.getElementById("main-content");
    mainContent.focus();
  }
  return (
    <a className="skip-link" href="#main-content" onClick={handleSkip}>
      Skip to main content
    </a>
  );
}
export default SkipLink;
