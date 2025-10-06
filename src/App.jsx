import { useState } from "react";

//! We Keep this object outside the component to avoid re-creating it on every render and recreating the array in memory every time
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function App() {
  //! Current Step is a static value for now
  // const step = 1;

  //! Current Step is a dynamic value now by State
  // & State Must be initialized in the top level of the component
  const [step, setStep] = useState(1);

  const [isOpen, setIsOpen] = useState(true);

  //! Event Handlers for Buttons
  function handlePreviousBtn() {
    // We don't want to go to step 0 or negative steps
    if (step > 1) setStep(step - 1);
  }
  function handleNextBtn() {
    // We don't want to go beyond the last step
    if (step < messages.length) setStep(step + 1);
  }
  return (
    <>
      <button
        className="close"
        onClick={() => {
          setIsOpen(!isOpen); // Toggle the isOpen state
        }}
      >
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>

          <p className="message">
            Step {step}: {messages[step - 1]}
          </p>

          <div className="buttons">
            <button
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
              onClick={() => {
                handlePreviousBtn();
              }}
            >
              Previous
            </button>
            <button
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
              onClick={() => {
                handleNextBtn();
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
