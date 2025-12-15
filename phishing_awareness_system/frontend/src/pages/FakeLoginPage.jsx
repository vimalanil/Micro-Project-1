import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/simulation.css'; // You'll need to create this CSS file

function FakeLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Email, 2: Password

  // IMPORTANT: This function is the educational part. 
  // It PREVENTS the form submission and provides feedback.
  const handleSubmit = (e) => {
    e.preventDefault();

    if (step === 1) {
      // Simulate moving to the password screen
      setStep(2);
    } else {
      // Step 2: User attempts to enter password and submit

      // 🛑 SAFETY WARNING & EDUCATIONAL FEEDBACK
      alert(
        "🚨 PHISHING ALERT! 🚨\n\n" +
        "You just submitted (or were about to submit) your credentials on a fake page!\n\n" +
        "This simulation demonstrates credential harvesting. A real attack would have captured your details.\n\n" +
        "Never enter your password on a page you reached via a suspicious link."
      );

      // Redirect the user back to the quiz results or dashboard
      // Note: In your Quiz code, you should update the score before navigating here.
      navigate('/'); 
    }
  };

  return (
    <div className="simulation-page">
      <div className="login-box">
        <h1 className="login-title">Secure Portal</h1>
        <p className="login-subtitle">Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              {/* Email Input Step */}
              <input
                type="email"
                placeholder="Email or phone"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
                required
              />
              <button type="submit" className="login-button primary-btn">
                Next
              </button>
            </>
          ) : (
            <>
              {/* Password Input Step */}
              <div className="user-display">
                <p>User: {email}</p>
              </div>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                required
              />
              <button type="submit" className="login-button primary-btn">
                Sign In
              </button>
              <div className="footer-links">
                <a href="#forgot" className="footer-link">Forgot password?</a>
              </div>
            </>
          )}

          <div className="educational-note">
            <p>
              <strong>NOTE:</strong> This is a safe, educational simulation. Your input is **NOT** being recorded or sent anywhere.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FakeLoginPage;