# Employee Management Backend

This is the backend API for the Employee Management System (MERN stack).

## Setup
1. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET, PORT)
2. Install dependencies: `npm install`
3. Start server: `npm run dev` (nodemon) or `npm start`

## API Endpoints
- POST /api/auth/register - register user
- POST /api/auth/login - login user

Protected (Require `Authorization: Bearer <token>` header):
- POST /api/employees - create employee
- GET /api/employees - get all employees
- GET /api/employees/:id - get employee by id
- PUT /api/employees/:id - update employee
- DELETE /api/employees/:id - delete employee

Use a tool like Postman to test.
