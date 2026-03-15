const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const authRoutes = require("./routes/auth");
const uploadRoutes = require("./routes/uploads");
const dashboardRoutes = require("./routes/dashboard");
const favoriteRoutes = require("./routes/favorites");
const deleteRoutes = require("./routes/delete");
app.use("/api/auth", authRoutes);

/* FIXED ROUTE */
app.use("/api", uploadRoutes); 
app.use("/api/dashboard", dashboardRoutes);
app.use("/api", favoriteRoutes);
app.use("/api", deleteRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});