const express = require("express");
const cors = require("cors");

// Load database config
const Database = require("./config/database");

// Import routes
const authRoutes = require("./api/routes/auth.route");
const userDataRoutes = require("./api/routes/userData.route");
const productRoutes = require("./api/routes/product.route");
const saleHistoryRoutes = require("./api/routes/saleHistory.route");
// Create express app
const app = express();

// Middleware
app.use(express.json());
app.use("/public", express.static("public"));
app.use(cors());

// Connect to MongoDB
Database.connect();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/userData", userDataRoutes);
app.use("/api/product" , productRoutes)
app.use("/api/history" , saleHistoryRoutes)

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = app;
