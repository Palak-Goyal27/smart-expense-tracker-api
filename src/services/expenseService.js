const { readExpenses, writeExpenses } = require("../utils/fileHelper");
const { v4: uuidv4 } = require("uuid");

async function addExpense(expenseData) {
  const expenses = await readExpenses();

  const newExpense = {
    id: uuidv4(),
    ...expenseData,  // this is a spread operator that will take all the properties of the expenseData object and add them to the newExpense object
  };

  expenses.push(newExpense);

  await writeExpenses(expenses);

  return newExpense;
}

async function getAllExpenses() {
  const expenses = await readExpenses();
  return expenses;
}

module.exports = {
  addExpense,
  getAllExpenses,
};