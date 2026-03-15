const express = require("express");
const router = express.Router();
const db = require("../config/db"); // your MySQL connection

// DELETE MEMORY
router.delete("/delete/:id", (req, res) => {

  const memoryId = req.params.id;

  const sql = "DELETE FROM memories WHERE id = ?";

  db.query(sql, [memoryId], (err, result) => {

    if (err) {
      console.error("Delete error:", err);
      return res.status(500).json({ message: "Delete failed" });
    }

    res.json({
      message: "Memory deleted successfully"
    });

  });

});

module.exports = router;