const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Explicitly load .env relative to this file, not cwd (helps when starting from different working directories)
const envPath = path.resolve(__dirname, '.env');
const envResult = dotenv.config({ path: envPath });
if (envResult.error) {
  console.warn(`.env file not loaded from ${envPath} — ${envResult.error.message}`);
} else {
  console.log(`Loaded .env from ${envPath}`);
}

// Fail fast if critical env variable is missing
if (!process.env.JWT_SECRET || process.env.JWT_SECRET === '') {
  console.error('FATAL: JWT_SECRET is not set. Copy backend/.env.example to backend/.env and set JWT_SECRET to a secure value.');
  console.error('Current JWT_SECRET present?:', !!process.env.JWT_SECRET);
  console.error('Tip: run the server from the backend folder:');
  console.error('  cd backend && npm run dev');
  process.exit(1);
}

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));

// Simple root
app.get('/', (req, res) => res.send('Employee Management API'));

// Error handler (basic)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
