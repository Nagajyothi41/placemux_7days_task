import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {

  const navigate = useNavigate();

  const score =
    Number(localStorage.getItem("score")) || 0;

  const total =
    Number(localStorage.getItem("total")) || 0;

  const percentage =
    Number(localStorage.getItem("percentage")) || 0;

  const performance =
    localStorage.getItem("performance") ||
    "Need Practice";

  let badgeColor = "#ef4444";

  if (percentage >= 80) {
    badgeColor = "#22c55e";
  }
  else if (percentage >= 60) {
    badgeColor = "#f59e0b";
  }

  return (

    <div className="result-container">

      <div className="result-card">

        <div className="result-icon">
          🎉
        </div>

        <h1>
          Assessment Completed
        </h1>

        <p className="result-subtitle">
          Your assessment has been submitted successfully
        </p>

        <div className="score-circle">
          {percentage}%
        </div>

        <div
          className="performance-badge"
          style={{
            background: badgeColor
          }}
        >
          {performance}
        </div>

        <div className="stats">

          <div className="stat-box">

            <h3>{score}</h3>

            <p>
              Correct Answers
            </p>

          </div>

          <div className="stat-box">

            <h3>{total}</h3>

            <p>
              Total Questions
            </p>

          </div>

        </div>

        <div className="progress-wrapper">

          <div
            className="progress-bar"
            style={{
              width: `${percentage}%`
            }}
          />

        </div>

        <h2>
          Score : {score} / {total}
        </h2>

        <button
          className="jobs-btn"
          onClick={() =>
            navigate("/jobs")
          }
        >
          💼 View Job Recommendations
        </button>

        <button
          className="dashboard-btn"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          🏠 Back To Dashboard
        </button>

      </div>

    </div>

  );

}

export default Result;