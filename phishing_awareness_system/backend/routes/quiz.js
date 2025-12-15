const express = require("express");
const router = express.Router();
const db = require("../db"); // your mysql connection

// Save quiz score
router.post("/save", (req, res) => {
  const { email, score, total } = req.body;
  const percentage = Math.round((score / total) * 100);

  const sql = `
    INSERT INTO quiz_scores (email, score, total, percentage)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [email, score, total, percentage], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }
    res.json({ message: "Score saved" });
  });
});

// Get latest quiz score for user
router.get("/latest/:email", (req, res) => {
  const email = req.params.email;

  const sql = `
    SELECT score, total, percentage, attempted_at
    FROM quiz_scores
    WHERE email = ?
    ORDER BY attempted_at DESC
    LIMIT 1
  `;

  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.json(null);

    res.json(result[0]);
  });
});

module.exports = router;
