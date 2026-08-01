const request = require("supertest");
const app = require("../src/app");

describe("Smart Expense Tracker API", () => {

  test("GET / should return welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Smart Expense Tracker API is running");
  });

  test("GET /expenses should return all expenses", async () => {
    const response = await request(app).get("/expenses");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.count).toBeGreaterThan(0);
  });

  test("GET /expenses?category=Food should return Food expenses", async () => {
    const response = await request(app).get("/expenses?category=Food");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);

    response.body.data.forEach(expense => {
      expect(expense.category).toBe("Food");
    });
  });

  test("GET /expenses/summary should return total expenses", async () => {
    const response = await request(app).get("/expenses/summary");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.total).toBeGreaterThan(0);
  });

  test("GET /expenses/summary?category=Travel should return Travel summary", async () => {
    const response = await request(app).get("/expenses/summary?category=Travel");

    expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.category).toBe("Travel");
    expect(response.body.total).toBe(150);
  });

});