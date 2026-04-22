import React, { useState } from "react";
import axios from "axios";

export default function BloodGroupLab() {

  const [step, setStep] = useState(0);
  const [resultData, setResultData] = useState(null);
  const [observations, setObservations] = useState({});
  const [loading, setLoading] = useState(false);

  const steps = [
    "Start Experiment",
    "Add Anti-A Serum",
    "Add Anti-B Serum",
    "Add Anti-D Serum",
    "View Results"
  ];

  const startExperiment = async () => {

    setLoading(true);

    const res = await axios.get(
      "http://127.0.0.1:5000/api/lab/blood-group-guided"
    );

    setResultData(res.data);
    setLoading(false);
    setStep(1);
  };

  const nextStep = (reagent) => {

    const reaction = resultData.reactions[reagent];

    setObservations(prev => ({
      ...prev,
      [reagent]: reaction
    }));

    setStep(prev => prev + 1);
  };

  return (

    <div className="lab-card">

      {/* TITLE */}
      <h2 className="lab-title">
        Blood Group Determination Simulator
      </h2>


      {/* STEP PROGRESS */}
      <div className="lab-progress">

        {steps.map((label, index) => (

          <div
            key={index}
            className={
              index <= step
                ? "progress-step active"
                : "progress-step"
            }
          >
            {label}
          </div>

        ))}

      </div>


      {/* LOADING */}
      {loading && (
        <div className="lab-loading-box">
          Preparing blood sample...
        </div>
      )}


      {/* STEP 0 */}
      {step === 0 && (

        <div className="lab-section">

          <h4>Objective</h4>
          <p>
            Determine ABO and Rh blood group using antisera.
          </p>

          <h4>Apparatus</h4>

          <div className="apparatus-grid">

            <div className="apparatus-item">Glass Slide</div>
            <div className="apparatus-item">Anti-A Serum</div>
            <div className="apparatus-item">Anti-B Serum</div>
            <div className="apparatus-item">Anti-D Serum</div>
            <div className="apparatus-item">Blood Sample</div>

          </div>

          <button
            className="lab-btn primary"
            onClick={startExperiment}
          >
            Start Experiment
          </button>

        </div>
      )}


      {/* STEP CONTROLS */}
      {step >= 1 && step <= 3 && resultData && (

        <div className="lab-section">

          <h4>Procedure Step {step}</h4>

          {step === 1 &&
            <button
              className="lab-btn reagent"
              onClick={() => nextStep("Anti-A")}
            >
              Add Anti-A Serum
            </button>
          }

          {step === 2 &&
            <button
              className="lab-btn reagent"
              onClick={() => nextStep("Anti-B")}
            >
              Add Anti-B Serum
            </button>
          }

          {step === 3 &&
            <button
              className="lab-btn reagent"
              onClick={() => nextStep("Anti-D")}
            >
              Add Anti-D Serum
            </button>
          }

        </div>
      )}


      {/* OBSERVATION LIVE */}
      {Object.keys(observations).length > 0 && (

        <div className="lab-observation-live">

          <h4>Live Observations</h4>

          <div className="observation-grid">

            {Object.entries(observations).map(([key, value]) => (

              <div className="observation-card" key={key}>

                <div>{key}</div>

                <div className={
                  value === "+" ? "positive" : "negative"
                }>
                  {value === "+"
                    ? "Agglutination"
                    : "No Reaction"}
                </div>

              </div>

            ))}

          </div>

        </div>
      )}


      {/* FINAL RESULT */}
      {step >= 4 && (

        <div className="lab-results">

          <h4>Final Result</h4>

          <div className="lab-result-box">

            <div className="result-group">
              Blood Group: {resultData.group}
            </div>

            <div>
              {resultData.interpretation}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}