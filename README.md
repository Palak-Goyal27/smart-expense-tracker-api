# Smart Expense Tracker API

A RESTful API built with Node.js and Express.js to manage personal expenses. The API allows users to add, view, filter, summarize, and delete expenses. Data is stored in a local JSON file, making the project lightweight and easy to run without a database.

---

## Features

- Add a new expense
- View all expenses
- Filter expenses by category
- Calculate total expenses
  - Overall total
  - Category-wise total
- Delete an expense
- Input validation
- JSON file-based storage
- RESTful API design

---

## Tech Stack

- Node.js
- Express.js
- UUID
- Jest
- Supertest
- Nodemon

---

## Project Structure

```
smart-expense-tracker-api
│
├── src
│   ├── controllers
│   ├── data
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── tests
├── README.md
├── AI_NOTES.md
├── package.json
└── .gitignore
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project directory

```bash
cd smart-expense-tracker-api
```

Install dependencies

```bash
npm install
```

---

## Running the Server

Development mode

```bash
npm run dev
```

Production mode

```bash
npm start
```

---

## Live API

The API is deployed on Render.

**Base URL:**

https://smart-expense-tracker-api-60e5.onrender.com

---

## Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/expenses` | Add a new expense |
| GET | `/expenses` | Get all expenses |
| GET | `/expenses?category=Food` | Filter expenses by category |
| GET | `/expenses/summary` | Get total expenses |
| GET | `/expenses/summary?category=Food` | Get category-wise total |
| DELETE | `/expenses/:id` | Delete an expense |

## Running Tests

```bash
npm test
```

---

## API Endpoints

### Add Expense

```
POST /expenses
```

### Get All Expenses

```
GET /expenses
```

### Filter by Category

```
GET /expenses?category=Food
```

### Get Expense Summary

```
GET /expenses/summary
```

### Get Category Summary

```
GET /expenses/summary?category=Food
```

### Delete Expense

```
DELETE /expenses/:id
```

---

## Sample Request

```json
{
  "title": "Pizza",
  "amount": 350,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

## Future Improvements

- Database integration (MongoDB/PostgreSQL)
- User authentication
- Pagination
- Expense editing
- Docker support

---

## Author

**Palak Goyal**