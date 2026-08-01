const express = require("express");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

// Middleware
app.use(express.json());

app.use("/expenses", expenseRoutes);

// Temporary Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Smart Expense Tracker API"
  });
});

module.exports = app;