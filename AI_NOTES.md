# AI Usage Notes

## AI Tools Used

- ChatGPT

---

## 1. Which parts were AI-assisted?

AI was used as a learning and development assistant throughout the project.

AI helped with:

- Designing the project folder structure.
- Explaining Express.js concepts.
- Suggesting the overall REST API architecture.
- Providing examples for controllers, services, and routes.
- Explaining JavaScript concepts such as `filter()`, `reduce()`, and the spread operator.
- Suggesting improvements for validation and error handling.
- Helping write project documentation.

The final implementation was manually written, integrated, and tested within the project.

---

## 2. What I validated, tested, or changed

I reviewed and tested every endpoint using Postman.

During development I:

- Modified AI-generated examples to match the assignment requirements.
- Changed the category filtering endpoint to use query parameters (`GET /expenses?category=...`) to better match REST API conventions and the assignment.
- Added request validation for expense fields.
- Verified JSON file storage after every create and delete operation.
- Tested successful and invalid requests manually.
- Updated the project structure as development progressed.
- Improved deployment configuration by using `process.env.PORT || 3000`.

---

## 3. AI suggestions not used

Some suggestions were intentionally not implemented.

These included:

- Database integration (MongoDB)
- Authentication and user accounts
- Docker support
- Swagger/OpenAPI documentation
- Additional middleware that was unnecessary for this assignment

These features were not added because the assignment specifically requested a lightweight REST API using in-memory or JSON file storage without requiring a database.

---

## Summary

AI was used as a development assistant to explain concepts, review code, and suggest improvements.

All features were implemented, tested, debugged, and verified before submission.