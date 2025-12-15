import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔐 Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem("isLoggedIn") === "true") {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.email || !form.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/login", form);

      // ✅ store login session
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", form.email);

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  // ⌨️ Enter key support
  const handleKeyPress = (e) => {
    if (e.key === "Enter") submit();
  };

  return (
    <div className="auth-container">
      <h2>Secure Login</h2>

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        onKeyDown={handleKeyPress}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
        onKeyDown={handleKeyPress}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      <div className="auth-link">
        <Link to="/register">New user? Register here</Link>
      </div>
    </div>
  );
}

export default Login;
