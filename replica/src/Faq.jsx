import { useId, useState } from "react";
import { Icon } from "./FarePicker";
import "./flightServices.css";

// A closed answer stays in the page and is only hidden visually. Questions open
// independently, so the one being tapped never moves.
function Question({ question, answer }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="sv-question" data-open={open}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <Icon name="down" size={16} />
          <span>{question}</span>
        </button>
      </h3>
      <div id={id} className="sv-answer">
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq({ questions }) {
  return (
    <div className="fc sv-faq">
      {questions.map((item) => (
        <Question key={item.question} {...item} />
      ))}
    </div>
  );
}
