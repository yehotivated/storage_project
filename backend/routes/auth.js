// routes/auth.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Login route for testing with plaintext password
router.post("/login", (req, res) => {
  const { username, password } = req.body; // match frontend form

  // Query by username (not email)
  const sql = "SELECT * FROM users WHERE username = ?";

  db.query(sql, [username], (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.json({ message: "User not found" });
    }

    const user = result[0];

    // Plaintext password check for testing
    if (password === user.password) {
      console.log("Login success:", username);

      // ✅ Return username at top level for frontend
      return res.json({
          message: "Login success",
          username: user.username,
          userId: user.id
        });
    } else {
      console.log("Wrong password for user:", username);
      return res.json({ message: "Wrong password" });
    }
  });
});

module.exports = router;