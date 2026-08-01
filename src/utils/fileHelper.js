const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/expenses.json");

async function readExpenses()  { 
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

async function writeExpenses(expenses) {
  await fs.writeFile(filePath, JSON.stringify(expenses, null, 2));
}

module.exports = {
  readExpenses,
  writeExpenses,
};