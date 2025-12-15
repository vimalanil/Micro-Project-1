import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [quizResult, setQuizResult] = useState(null);

  // 📊 Fetch latest quiz score from DB
  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (!email) return;

    axios
      .get(`http://localhost:5000/api/quiz/latest/${email}`)
      .then((res) => {
        setQuizResult(res.data);
      })
      .catch((err) => {
        console.error("Error fetching quiz score", err);
      });
  }, []);

  // 🔐 Logout
  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const getLevel = (percent) => {
    if (percent >= 80) return "Excellent";
    if (percent >= 50) return "Average";
    return "Needs Improvement";
  };

  return (
    <div className="cs-dashboard">
      {/* 🔝 Top Bar */}
      <div className="cs-dash-top">
        <div>
          <h2>🛡️ CyberShield Dashboard</h2>
          <p>Cybersecurity Awareness & Defensive Tools</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      {/* 📊 Summary Cards */}
      <div className="cs-summary">
        <div className="cs-summary-card">
          <h3>🎣 Phishing Awareness</h3>
          <p>Test your ability to identify phishing attacks.</p>
          <button onClick={() => navigate("/quiz")}>Start Quiz</button>
        </div>

        <div className="cs-summary-card">
          <h3>🔐 Password Security</h3>
          <p>Check password strength and hygiene.</p>
          <button onClick={() => navigate("/password-checker")}>
            Check Password
          </button>
        </div>

        <div className="cs-summary-card">
          <h3>🌐 URL Safety Checker</h3>
          <p>Detect suspicious or phishing URLs.</p>
          <button onClick={() => navigate("/url-checker")}>
            Check URL
          </button>
        </div>

        <div className="cs-summary-card">
          <h3>📊 Quiz Performance</h3>

          {quizResult ? (
            <>
              <p>
                Score: <strong>{quizResult.score}/{quizResult.total}</strong>
              </p>
              <p>
                Accuracy: <strong>{quizResult.percentage}%</strong>
              </p>
              <p>
                Level: <strong>{getLevel(quizResult.percentage)}</strong>
              </p>
              <small>
                Last Attempt:{" "}
                {new Date(quizResult.attempted_at).toLocaleString()}
              </small>
            </>
          ) : (
            <p>No quiz attempted yet.</p>
          )}
        </div>
      </div>

      {/* 🎓 Awareness */}
      <div className="cs-awareness">
        <h3>Cybersecurity Awareness</h3>
        <ul>
          <li>Do not click unknown or shortened links</li>
          <li>Verify sender email addresses</li>
          <li>Use strong and unique passwords</li>
          <li>Enable multi-factor authentication</li>
        </ul>

        <button
          className="cs-learn-btn"
          onClick={() => navigate("/awareness")}
        >
          Learn More
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
