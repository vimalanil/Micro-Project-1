// frontend/src/pages/ResultsPage.jsx

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Safely extract the data passed from the quiz
  const { questions, score } = location.state || { questions: [], score: 0 };

  const totalQuestions = questions.length;

  // Categorized analysis
  const categoryResults = {};
  questions.forEach((q) => {
    const category = q.category || "General";
    if (!categoryResults[category]) {
      categoryResults[category] = { correct: 0, total: 0 };
    }
    categoryResults[category].total += 1;
    if (q.isCorrect) {
      categoryResults[category].correct += 1;
    }
  });

  const handleRestart = () => {
    navigate("/quiz");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="dashboard">
      <h2>🎉 Quiz Results</h2>

      <div
        style={{
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          marginBottom: "20px",
        }}
      >
        <h3>
          Your Final Score: {score} / {totalQuestions}
        </h3>

        {score >= totalQuestions * 0.75 ? (
          <p style={{ color: "green", fontWeight: "bold" }}>
            ✅ Excellent! High awareness of phishing threats.
          </p>
        ) : (
          <p style={{ color: "red", fontWeight: "bold" }}>
            ⚠️ You need more practice. Review your answers below to improve!
          </p>
        )}
      </div>

      <hr />

      <h3>📈 Breakdown by Category</h3>
      <ul style={{ textAlign: "left" }}>
        {Object.keys(categoryResults).map((category) => (
          <li key={category}>
            <strong>{category}:</strong>{" "}
            {categoryResults[category].correct} /{" "}
            {categoryResults[category].total} Correct
          </li>
        ))}
      </ul>

      <hr />

      <h3>🔍 Review Your Answers</h3>
      {questions.map((q, index) => (
        <div
          key={q.questionId}
          style={{
            border: "1px solid #eee",
            padding: "10px",
            margin: "10px 0",
            backgroundColor: q.isCorrect ? "#e6ffe6" : "#ffe6e6",
            borderRadius: "5px",
            textAlign: "left",
          }}
        >
          <p>
            <strong>Q{index + 1}:</strong> {q.question}
          </p>
          <p>
            <strong>Your Answer:</strong>
            <span
              style={{
                color: q.isCorrect ? "green" : "red",
                fontWeight: "bold",
                marginLeft: "5px",
              }}
            >
              {q.selectedAnswer || "N/A (Simulation triggered)"}
            </span>
            {q.type === "simulation" &&
              q.selectedAnswer?.includes("Suspicious Link") && (
                <span style={{ color: "red", marginLeft: "10px" }}>
                  (Led to simulation!)
                </span>
              )}
          </p>

          {!q.isCorrect && (
            <p style={{ color: "darkgreen" }}>
              <strong>Correct Answer:</strong> {q.answer}
            </p>
          )}
        </div>
      ))}

      {/* ACTION BUTTONS */}
      <div style={{ marginTop: "25px", display: "flex", gap: "15px" }}>
        <button onClick={handleRestart}>Restart Quiz</button>
        <button onClick={handleDashboard}>⬅ Back to Dashboard</button>
      </div>
    </div>
  );
}

export default ResultsPage;
