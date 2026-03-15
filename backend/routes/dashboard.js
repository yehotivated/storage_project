// routes/dashboard.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET /api/dashboard?userId=1
router.get("/", (req, res) => {
  const userId = req.query.userId;

  if (!userId) return res.status(400).json({ message: "User ID is required" });

  // Get user info
  db.query("SELECT username FROM users WHERE id = ?", [userId], (err, users) => {
    if (err || users.length === 0)
      return res.status(500).json({ message: "User not found" });

    const username = users[0].username;

    // Get memories for user
    db.query(
      "SELECT id, url, title, favorite, createdAt FROM memories WHERE userId = ? ORDER BY createdAt DESC",
      [userId],
      (err2, memories) => {
        if (err2) return res.status(500).json({ message: "Error fetching memories" });

        res.json({
          username,
          totalMemories: memories.length,
          storageUsed: (memories.length * 0.02).toFixed(2), // Example storage
          recentMemories: memories.slice(0, 4), // latest 4
          favoriteMemories: memories.filter((m) => m.favorite) || [],
        });
      }
    );
  });
});

module.exports = router;