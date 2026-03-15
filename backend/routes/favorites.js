const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Toggle favorite
router.post("/favorite", (req, res) => {
  const { memoryId } = req.body;

  const sql = `
    UPDATE memories 
    SET favorite = NOT favorite
    WHERE id = ?
  `;

  db.query(sql, [memoryId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "Favorite updated" });
  });
});

module.exports = router;