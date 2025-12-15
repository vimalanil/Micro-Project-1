import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";

function Register() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    username: "",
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
    const { fullname, email, username, password } = form;

    if (!fullname || !email || !username || !password) {
      alert("All fields are required");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/register", form);

      alert("Registration successful");
      navigate("/login");
    } catch (error) {
      alert("Registration failed. Email or username may already exist.");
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
      <h2>Create Account</h2>

      <input
        name="fullname"
        placeholder="Full Name"
        onChange={handleChange}
        onKeyDown={handleKeyPress}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        onKeyDown={handleKeyPress}
      />

      <input
        name="username"
        placeholder="Username"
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
        {loading ? "Registering..." : "Register"}
      </button>

      <div className="auth-link">
        <Link to="/login">Already registered? Login</Link>
      </div>
    </div>
  );
}

export default Register;
