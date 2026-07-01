import { useState } from "react";
import "./App.css";

function App() {
  const [prediction, setPrediction] = useState("");

  const handlePredict = () => {
    setPrediction("🟢 Low Attrition Risk");
  };

  return (
    <div className="container">

      <header className="header">
        <h1>🤖 AI Employee Attrition Prediction</h1>
        <p>IBM HR Analytics Dashboard</p>
      </header>

      <div className="dashboard">

        <div className="left">

          <div className="card">

            <h2>Employee Details</h2>

            <div className="input-group">
              <label>Age</label>
              <input type="number" placeholder="Enter Age" />
            </div>

            <div className="input-group">
              <label>Department</label>
              <select>
                <option>Sales</option>
                <option>Research & Development</option>
                <option>Human Resources</option>
              </select>
            </div>

            <div className="input-group">
              <label>Monthly Income</label>
              <input type="number" placeholder="Monthly Income" />
            </div>

            <div className="input-group">
              <label>Distance From Home</label>
              <input type="number" placeholder="Distance" />
            </div>

            <div className="input-group">
              <label>Years At Company</label>
              <input type="number" placeholder="Years" />
            </div>

            <div className="input-group">
              <label>Job Satisfaction</label>
              <select>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </div>

            <div className="input-group">
              <label>OverTime</label>
              <select>
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>

            <button onClick={handlePredict}>
              Predict Attrition
            </button>

          </div>

        </div>

        <div className="right">

          <div className="card">

            <h2>Prediction Result</h2>

            <div className="prediction">

              {prediction === "" ? (
                <h3>No Prediction Yet</h3>
              ) : (
                <>
                  <h2>{prediction}</h2>

                  <div className="confidence">
                    Confidence
                    <span>92%</span>
                  </div>

                  <div className="recommendation">

                    <h3>AI Recommendation</h3>

                    <ul>
                      <li>✔ Improve Employee Engagement</li>
                      <li>✔ Offer Skill Development</li>
                      <li>✔ Review Work-Life Balance</li>
                      <li>✔ Salary Review Recommended</li>
                    </ul>

                  </div>

                </>
              )}

            </div>

          </div>

          <div className="stats">

            <div className="stat-card">
              <h2>1470</h2>
              <p>Total Employees</p>
            </div>

            <div className="stat-card">
              <h2>237</h2>
              <p>Attrition Cases</p>
            </div>

            <div className="stat-card">
              <h2>84%</h2>
              <p>Model Accuracy</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;