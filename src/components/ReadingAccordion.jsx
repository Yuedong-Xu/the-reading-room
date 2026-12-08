import { useState, useId } from "react";

const questions = [
  {
    id: "reading-habit",
    question: "How do I start a reading habit?",
    answer:
      "Start with 10 to 15 minutes a day. Choose a book you genuinely enjoy rather than one you feel obligated to finish.",
  },
  {
    id: "unfinished-book",
    question: "What if I cannot finish a book?",
    answer:
      "It is perfectly fine to put a book aside. Explore another genre or return to the book when you feel ready.",
  },
  {
    id: "remember-reading",
    question: "How can I remember what I read?",
    answer:
      "Write a short reflection after each reading session. Use your Reading Journal to collect memorable passages and ideas.",
  },
];

function ReadingAccordion() {
  const [openSection, setOpenSection] = useState(null);
  const accordionId = useId();
  function handleToggle(sectionId) {
    if (openSection === sectionId) {
      setOpenSection(null);
    } else {
      setOpenSection(sectionId);
    }
  }
  return (
    <section className="reading-faq">
      <h2>Frequently asked questions</h2>

      <div className="accordion">
        {questions.map((item) => (
          <div className="accordion-item" key={item.id}>
            <h3 className="accordion-heading">
              <button
                className="accordion-button"
                type="button"
                aria-expanded={openSection === item.id}
                aria-controls={`${accordionId}-${item.id}`}
                onClick={() => handleToggle(item.id)}
              >
                {item.question}

                <span aria-hidden="true">
                  {openSection === item.id ? "−" : "+"}
                </span>
              </button>
            </h3>

            <div
              className="accordion-panel"
              id={`${accordionId}-${item.id}`}
              hidden={openSection !== item.id}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ReadingAccordion;
