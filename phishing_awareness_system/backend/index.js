const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

// ================= MYSQL CONNECTION =================

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "4442", // your MySQL password
  database: "cyber_awareness",
});

db.connect((err) => {
  if (err) {
    console.log("DB Connection Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

// ================= AUTH APIs =================

// Register API
app.post("/api/auth/register", async (req, res) => {
  const { fullname, email, username, password } = req.body;

  if (!fullname || !email || !username || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO users (fullname, email, username, password) VALUES (?, ?, ?, ?)";

  db.query(sql, [fullname, email, username, hashedPassword], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Registration failed" });
    }
    res.json({ message: "Registration successful" });
  });
});

// Login API
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, result) => {
    if (err || result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, result[0].password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful" });
  });
});

// ================= QUIZ APIs =================

// SAVE QUIZ SCORE  ✅ FIXED (user_email)
app.post("/api/quiz/save", (req, res) => {
  const { email, score, total } = req.body;

  if (!email || score === undefined || !total) {
    return res.status(400).json({ message: "Invalid quiz data" });
  }

  const percentage = Math.round((score / total) * 100);

  const sql = `
    INSERT INTO quiz_scores (user_email, score, total, percentage)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [email, score, total, percentage], (err) => {
    if (err) {
      console.error("Quiz Save Error:", err);
      return res.status(500).json({ message: "Failed to save score" });
    }

    res.json({ message: "Quiz score saved successfully" });
  });
});

// GET LATEST QUIZ SCORE  ✅ FIXED (user_email)
app.get("/api/quiz/latest/:email", (req, res) => {
  const email = req.params.email;

  const sql = `
    SELECT score, total, percentage, attempted_at
    FROM quiz_scores
    WHERE user_email = ?
    ORDER BY attempted_at DESC
    LIMIT 1
  `;

  db.query(sql, [email], (err, result) => {
    if (err) {
      console.error("Fetch Quiz Error:", err);
      return res.status(500).json({ message: "Failed to fetch score" });
    }

    if (result.length === 0) {
      return res.json(null);
    }

    res.json(result[0]);
  });
});

// ================= SERVER =================

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
