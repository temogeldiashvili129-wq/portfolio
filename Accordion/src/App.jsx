import { useState } from "react";
import "./App.css";
import Question from "./components/question/Question";

import mainImg from "./images/illustration-woman-online-mobile.svg";
import bgDesktop from "./images/bg-pattern-desktop.svg";
import bgMobile from "./images/bg-pattern-mobile.svg";

function App() {
  const [active, setActive] = useState(0);
  const questionNumbers = [1, 2, 3, 4, 5];

  return (
    <>
      <div className="container">
        <div className="img-container">
          <img src={mainImg} alt="illustration" className="main-img" />
          <picture>
            <source media="(min-width: 1000px)" srcSet={bgDesktop} />
            <img src={bgMobile} alt="shadow" className="pattern-img" />
          </picture>
        </div>

        <div className="content">
          <h1>FAQ</h1>
          <div className="accordion">
            {questionNumbers.map((number) => {
              return (
                <Question
                  key={number}
                  questionNumber={number}
                  active={active}
                  setActive={setActive}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
