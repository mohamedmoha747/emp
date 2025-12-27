# Employee Management System (MERN)

This project contains a backend (Node/Express/MongoDB) and frontend (React/Bootstrap) for an Employee Management System with JWT authentication.

## Backend (server)

1. Copy `backend/.env.example` to `backend/.env` and update values (MONGO_URI, JWT_SECRET, PORT).
   - **Important:** `JWT_SECRET` **must** be set. The server will exit on start if `JWT_SECRET` is missing to avoid runtime auth errors.
2. Install dependencies: `cd backend && npm install`.
3. Run server: `npm run dev` (requires `nodemon`) or `npm start`.
4. API endpoints:
   - POST /api/auth/register
   - POST /api/auth/login
   - Protected routes require `Authorization: Bearer <token>` header:
     - POST /api/employees
     - GET /api/employees
     - GET /api/employees/:id
     - PUT /api/employees/:id
     - DELETE /api/employees/:id

## Frontend (client)

1. Copy `frontend/.env.example` to `frontend/.env` if you need to change API URL.
2. Install dependencies: `cd frontend && npm install`.
3. Run app: `npm start` (opens at `http://localhost:3000`).

## Notes

- After registering or logging in, the app saves a JWT to `localStorage` and uses it to access protected routes.
- If CORS errors appear, ensure backend and frontend are running on allowed ports and backend has `cors()` middleware enabled.

## Quick start

1. Run MongoDB (local or cloud).
2. Start backend: `cd backend && npm install && npm run dev`.
3. Start frontend: `cd frontend && npm install && npm start`.

Happy coding! 🎉
