import React, { useState } from "react";

export default function DateCounter() {
  //! States for step and counter
  const [step, setStep] = useState(1);
  const [counter, setCounter] = useState(1);

  //! States for step and counter based on input (UnControlled Elements)
  const [stepInput, setStepInput] = useState(0);
  const [counterInput, setCounterInput] = useState(1);

  const date = new Date();
  date.setDate(date.getDate() + counter); // Update date based on step and counter
  let formattedDate = date.toDateString(); // Format the date to a readable string

  // For Input Based Date Calculation
  const dateInput = new Date();
  dateInput.setDate(dateInput.getDate() + stepInput); // Update date based on step and counter
  let formattedDateInput = dateInput.toDateString(); // Format the date to a readable string

  // Functions To Handle Plus and Minus

  // Add & Minus Steps
  function addStep() {
    setStep((prevStep) => prevStep + 1);
  }
  function MinusStep() {
    setStep((prevStep) => prevStep - 1);
  }

  // Add & Minus Counters
  function addCounter() {
    setCounter((prevCounter) => {
      return prevCounter + step;
    });
  }
  function minusCounter() {
    setCounter((prevCounter) => {
      return prevCounter - step;
    });
  }

  // Function to handle input change for step and counter (UnControlled Element)
  function handleStepInputChange(e) {
    const value = e.target.value;
    setStepInput(value);
  }

  function addStepInput() {
    setStepInput((prevStep) => Number(prevStep) + counterInput);
  }
  function minusStepInput() {
    setStepInput((prevStep) => Number(prevStep) - counterInput);
  }

  return (
    <>
      <h3 className="text-center fw-bold p-5">Date Counter</h3>

      <div className="container text-center">
        {/* Step Counter */}
        <div className="row align-items-center mb-3">
          <div className="col-3 " onClick={addStep}>
            <button className="btn btn-primary w-100">
              <i className="fa-solid fa-circle-plus"></i>
            </button>
          </div>

          <div className="col-6">
            <p className="my-0 fw-semibold fs-5">Step: {step}</p>
          </div>

          <div className="col-3" onClick={MinusStep}>
            <button className="btn btn-danger w-100">
              <i className="fa-solid fa-circle-minus "></i>
            </button>
          </div>
        </div>

        {/* Count Counter For Each Step */}
        <div className="row align-items-center mb-3">
          <div className="col-3" onClick={addCounter}>
            <button className="btn btn-primary w-100">
              <i className="fa-solid fa-circle-plus"></i>
            </button>
          </div>

          <div className="col-6">
            <p className="my-0 fw-semibold fs-5">Count: {counter}</p>
          </div>

          <div className="col-3" onClick={minusCounter}>
            <button className="btn btn-danger w-100">
              <i className="fa-solid fa-circle-minus"></i>
            </button>
          </div>
        </div>

        <p className="text-center fw-bold p-2">
          <span>
            {counter === 0
              ? "Today is "
              : counter > 0
              ? `In ${counter} days from today it will be `
              : `On ${Math.abs(counter)} days ago it was `}
          </span>
          <span>{formattedDate}</span>
        </p>
      </div>

      <div
        className="m-5 w-50 mx-auto bg-secondary  "
        style={{ height: "2px" }}
      />

      {/* //! Step and Count Counters based In Inputs (UnControlled Elements) */}

      <div className="container text-center">
        {/* Step Counter */}
        <div className="row align-items-center mb-3">
          <div className="col-3 " onClick={addStepInput}>
            <button className="btn btn-primary w-100">
              <i className="fa-solid fa-circle-plus"></i>
            </button>
          </div>

          <div className="col-6">
            <input
              type="number"
              className="form-control"
              value={stepInput}
              onChange={handleStepInputChange}
            />
          </div>

          <div className="col-3" onClick={minusStepInput}>
            <button className="btn btn-danger w-100">
              <i className="fa-solid fa-circle-minus "></i>
            </button>
          </div>
        </div>

        {/* Count Counter For Each Step */}
        <div className="row align-items-center mb-3">
          <div className="col-6 d-flex align-items-center justify-content-center m-auto ">
            <label htmlFor="counterInput" className="fw-semibold ">
              Count:{" "}
            </label>
            <input
              id="counterInput"
              type="range"
              min="0"
              max="100"
              value={counterInput}
              onChange={(e) => setCounterInput(Number(e.target.value))}
            />
            <span
              style={{
                marginLeft: "10px",
                fontWeight: "bold",
                paddingBottom: "5px",
              }}
            >
              {counterInput}
            </span>
          </div>
        </div>

        <p className="text-center fw-bold p-2">
          <span>
            {stepInput === 0
              ? "Today is "
              : stepInput > 0
              ? `In ${stepInput} days from today it will be `
              : `On ${Math.abs(stepInput)} days ago it was `}
          </span>
          <span>{formattedDateInput}</span>
        </p>
      </div>
    </>
  );
}
