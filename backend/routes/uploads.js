const express = require("express");
const router = express.Router();
const db = require("../config/db");
const upload = require("../middleware/upload");


// =========================
// UPLOAD IMAGE
// =========================
router.post("/upload", upload.single("file"), (req, res) => {

  const userId = req.body.userId;

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

  const sql = "INSERT INTO memories (userId, url) VALUES (?, ?)";

  db.query(sql, [userId, imageUrl], (err, result) => {

    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({
      message: "Upload success",
      url: imageUrl
    });

  });

});


// =========================
// GET GALLERY IMAGES
// =========================
router.get("/gallery", (req, res) => {

  // return favorite field so heart system works
  const sql = `
    SELECT id, userId, url, favorite, createdAt
    FROM memories
    ORDER BY createdAt DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Error fetching gallery" });
    }

    res.json(result);

  });

});

module.exports = router;