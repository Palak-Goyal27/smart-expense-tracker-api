const { readExpenses, writeExpenses } = require("../utils/fileHelper");
const { v4: uuidv4 } = require("uuid");

// Add a new expense
async function addExpense(expenseData) {
  const expenses = await readExpenses();

  const newExpense = {
    id: uuidv4(),
    ...expenseData,
  };

  expenses.push(newExpense);

  await writeExpenses(expenses);

  return newExpense;
}

// Get all expenses
async function getAllExpenses() {
  return await readExpenses();
}

// Get expenses by category
async function getExpensesByCategory(category) {
  const expenses = await readExpenses();

  return expenses.filter(
    (expense) =>
      expense.category?.toLowerCase() === category.toLowerCase()
  );
}

// Get total expense (overall or by category)
async function getExpenseSummary(category) {
  let expenses = await readExpenses();

  if (category) {
    expenses = expenses.filter(
      (expense) =>
        expense.category.toLowerCase() === category.toLowerCase()
    );
  }

  const total = expenses.reduce((sum, expense) => {
    return sum + Number(expense.amount);
  }, 0);

  return total;
}

async function deleteExpense(id) {
  const expenses = await readExpenses();

  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  );

  // Check if expense exists
  if (updatedExpenses.length === expenses.length) {
    return null;
  }

  await writeExpenses(updatedExpenses);

  return true;
}

module.exports = {
  addExpense,
  getAllExpenses,
  getExpensesByCategory,
  getExpenseSummary,
  deleteExpense,
};