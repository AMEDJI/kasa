import { useState, useId } from "react";
import "./Collapse.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const Collapse = ({ title, content, variant = "default" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const toggle = () => setIsOpen((o) => !o);

  return (
    <div className={`collapse collapse--${variant} ${isOpen ? "open" : ""}`}>
      <div
        className="collapse-header"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-controls={`panel-${id}`}
        aria-labelledby={`heading-${id}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
      >
        <h3 id={`heading-${id}`}>{title}</h3>
        <FontAwesomeIcon
          icon={isOpen ? faChevronUp : faChevronDown}
          className="collapse-icon"
        />
      </div>

      <div
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`heading-${id}`}
        className={`collapse-content ${isOpen ? "open" : ""}`}
      >
      {isOpen && content} 
      </div>
    </div>
  );
};

export default Collapse;
