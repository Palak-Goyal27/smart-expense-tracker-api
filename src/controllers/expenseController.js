const expenseService = require("../services/expenseService");

async function addExpense(req, res) {
  try {
    const { title, amount, category, date } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    if (
  amount === undefined ||
  typeof amount !== "number" ||
  amount <= 0
       ) 
    {
      return res.status(400).json({
        success: false,
        message: "Amount must be a positive number",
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
    const { category } = req.query;

    let expenses;

    if (category) {
      expenses = await expenseService.getExpensesByCategory(category);
    } else {
      expenses = await expenseService.getAllExpenses();
    }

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

async function getExpenseSummary(req, res) {
  try {
    const { category } = req.query;

    const total = await expenseService.getExpenseSummary(category);

    return res.status(200).json({
      success: true,
      category: category || "All",
      total,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

async function deleteExpense(req, res) {
  try {
    const { id } = req.params;

    const deleted = await expenseService.deleteExpense(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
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
  getExpenseSummary,
  deleteExpense,
};