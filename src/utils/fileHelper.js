const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/expenses.json");

// Read data from JSON file
async function readExpenses()  { // readexpenses read the json file data
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

// Write data to JSON file
async function writeExpenses(expenses) { // writeexpenses write the data to json file
  await fs.writeFile(filePath, JSON.stringify(expenses, null, 2));
}

module.exports = {
  readExpenses,
  writeExpenses,
};