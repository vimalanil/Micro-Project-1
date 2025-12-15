import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/cyber-ui.css";

const initialQuestions = [
  {
    questionId: 1,
    question:
      "You receive an email saying your bank account will be blocked unless you click a link immediately. What is this?",
    type: "choice",
    options: ["Legitimate email", "Phishing attempt", "System update"],
    answer: "Phishing attempt",
  },
  {
    questionId: 2,
    question: "Which of the following is a sign of phishing?",
    type: "choice",
    options: ["Correct grammar", "Urgent threats", "Official domain"],
    answer: "Urgent threats",
  },
  {
    questionId: 3,
    question:
      "An email urges you to secure your account. Which link would you click?",
    type: "simulation",
    options: [
      "Safe Link: view-account.mybank.com",
      "Suspicious Link: paypaI-secure-login.net (Click this to test!)",
    ],
    answer: "Safe Link: view-account.mybank.com",
  },
  {
    questionId: 4,
    question: "What should you do if you receive a suspicious link?",
    type: "choice",
    options: ["Click immediately", "Ignore and report", "Reply with details"],
    answer: "Ignore and report",
  },
];

function PhishingQuiz() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  // Track answers
  const [questions, setQuestions] = useState(
    initialQuestions.map((q) => ({
      ...q,
      selectedAnswer: null,
      isCorrect: false,
    }))
  );

  const handleAnswer = async (option) => {
    const isCorrect = option === questions[current].answer;

    const updatedQuestions = [...questions];
    updatedQuestions[current].selectedAnswer = option;
    updatedQuestions[current].isCorrect = isCorrect;
    setQuestions(updatedQuestions);

    const newScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(newScore);

    // Simulation trap
    if (
      questions[current].type === "simulation" &&
      option.includes("Suspicious Link")
    ) {
      navigate("/simulation");
      return;
    }

    // Next question
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      // ✅ Save score to database
      const email = localStorage.getItem("userEmail");

      try {
        await axios.post("http://localhost:5000/api/quiz/save", {
          email,
          score: newScore,
          total: questions.length,
        });
      } catch (err) {
        console.error("Failed to save quiz score", err);
      }

      // Navigate to results
      navigate("/results", {
        state: { questions: updatedQuestions, score: newScore },
      });
    }
  };

  return (
    <div className="cyber-page">
      <h2>🎣 Phishing Awareness Quiz</h2>

      <p className="quiz-progress">
        Question {current + 1} of {questions.length}
      </p>

      <div className="quiz-question">
        {questions[current].question}
      </div>

      <div className="quiz-options">
        {questions[current].options.map((opt, index) => (
          <button
            key={index}
            className="quiz-option"
            onClick={() => handleAnswer(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="quiz-footer">
        <button
          className="cyber-btn-secondary"
          onClick={() => navigate("/dashboard")}
        >
          ⬅ Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default PhishingQuiz;
