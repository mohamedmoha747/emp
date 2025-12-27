const mongoose = require('mongoose');

const connectDB = async () => {
  // Prefer environment variable; fall back to local default for convenience
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employee_management';

  if (!process.env.MONGO_URI) {
    console.warn('Warning: MONGO_URI is not set in .env. Using default local MongoDB:', mongoURI);
    console.warn('Tip: copy backend/.env.example to backend/.env and set MONGO_URI to your MongoDB connection string.');
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;