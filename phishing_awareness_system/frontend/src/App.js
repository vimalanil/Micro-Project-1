import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PhishingQuiz from "./pages/PhishingQuiz";
import ResultsPage from "./pages/ResultsPage.jsx";
import FakeLoginPage from "./pages/FakeLoginPage.jsx";
import PasswordChecker from "./pages/PasswordChecker.jsx";
import UrlChecker from "./pages/UrlChecker.jsx";
import CyberAwareness from "./pages/CyberAwareness.jsx";

/* 🔐 Route Protection */
const PrivateRoute = ({ children }) => {
  return localStorage.getItem("isLoggedIn") === "true"
    ? children
    : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 Protected Pages */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/quiz"
          element={
            <PrivateRoute>
              <PhishingQuiz />
            </PrivateRoute>
          }
        />

        <Route
          path="/results"
          element={
            <PrivateRoute>
              <ResultsPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/simulation"
          element={
            <PrivateRoute>
              <FakeLoginPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/password-checker"
          element={
            <PrivateRoute>
              <PasswordChecker />
            </PrivateRoute>
          }
        />

        <Route
          path="/url-checker"
          element={
            <PrivateRoute>
              <UrlChecker />
            </PrivateRoute>
          }
        />

        <Route
          path="/awareness"
          element={
            <PrivateRoute>
              <CyberAwareness />
            </PrivateRoute>
          }
        />

        {/* ❌ Fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
