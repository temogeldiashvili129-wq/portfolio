import React from "react";
import "./question.css";
import arrowIcon from "../../images/icon-arrow-down.svg";

export default function Question(props) {
  const isOpen = props.active === props.questionNumber;

  return (
    <div className={`question ${isOpen ? "opened" : ""}`}>
      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            props.setActive(0);
          } else {
            props.setActive(props.questionNumber);
          }
        }}
      >
        Question-{props.questionNumber}
        <img src={arrowIcon} alt="icon-arrow-down" />
      </button>
      <p className="question-content">Answer-{props.questionNumber}</p>
    </div>
  );
}
