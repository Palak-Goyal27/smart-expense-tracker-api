const expenseService = require("../services/expenseService");

async function addExpense(req, res) {
  try {
    const { title, amount, category, date } = req.body;

    // Validation
    if (!title || !title.trim()) {  // check if title is empty or not
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    if (amount === undefined || amount <= 0) { // check if amount is empty or not
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    if (!category || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Date is required",
      });
    }

    const newExpense = await expenseService.addExpense({
      title,
      amount,
      category,
      date,
    });

    return res.status(201).json({
      success: true,
      message: "Expense added successfully",
      data: newExpense,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

async function getAllExpenses(req, res) {
  try {
    const expenses = await expenseService.getAllExpenses();

    return res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

module.exports = {
  addExpense,
  getAllExpenses,
};