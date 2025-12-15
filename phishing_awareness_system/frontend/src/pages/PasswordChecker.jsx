import { useState } from "react";
import "../styles/auth.css";

function PasswordChecker() {
  const [password, setPassword] = useState("");

  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { text: "Weak", color: "red" };
    if (score === 2 || score === 3) return { text: "Medium", color: "orange" };
    return { text: "Strong", color: "green" };
  };

  const strength = getStrength();

  return (
    <div className="dashboard">
      <h2>Password Strength Analyzer</h2>
      <p>Check how strong your password is.</p>

      <input
        type="password"
        placeholder="Enter password"
        onChange={e => setPassword(e.target.value)}
      />

      {password && (
        <h3 style={{ color: strength.color }}>
          Strength: {strength.text}
        </h3>
      )}

      <ul style={{ textAlign: "left" }}>
        <li>At least 8 characters</li>
        <li>Uppercase & lowercase letters</li>
        <li>Numbers & symbols</li>
      </ul>
    </div>
  );
}

export default PasswordChecker;
