const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Temporary Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Smart Expense Tracker API"
  });
});

module.exports = app;