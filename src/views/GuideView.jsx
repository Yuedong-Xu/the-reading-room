import ReadingAccordion from "../components/ReadingAccordion";

function GuideView() {
  return (
    <div className="guide-view">
      <h1>Reading Guide</h1>

      <p className="section-description">
        Build a meaningful reading habit, one page at a time.
      </p>

      <section className="reading-plan">
        <h2>Build a reading habit</h2>

        <p>
          Start small, stay curious, and enjoy the process. Reading is a
          personal journey, not a competition.
        </p>

        <table className="reading-table">
          <caption>Your four-week reading plan</caption>

          <thead>
            <tr>
              <th scope="col">Week</th>
              <th scope="col">Reading goal</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <th scope="row">Week 1</th>
              <td>Read for 10 minutes each day.</td>
            </tr>

            <tr>
              <th scope="row">Week 2</th>
              <td>Explore a new genre.</td>
            </tr>

            <tr>
              <th scope="row">Week 3</th>
              <td>Write a short reading reflection.</td>
            </tr>

            <tr>
              <th scope="row">Week 4</th>
              <td>Review your progress and choose your next book.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ReadingAccordion />
    </div>
  );
}

export default GuideView;
