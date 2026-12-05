const mongoose = require('mongoose');
const env = require('./env');

/**
 * Connects to MongoDB Atlas using Mongoose.
 * In Task 1 starter mode, if MONGODB_URI is not configured, logs a clear
 * setup message and allows the server to run for health-check verification.
 */
const connectDB = async () => {
  if (!env.mongodbUri || env.mongodbUri.includes('<username>')) {
    console.warn(
      '[Database] MONGODB_URI is not configured. Copy server/.env.example to server/.env and add your MongoDB Atlas URI. Running in starter mode without a database connection.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(env.mongodbUri);
    console.log(`[Database] MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`[Database] Connection error: ${error.message}`);
    return false;
  }
};

const getDatabaseStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
};

module.exports = { connectDB, getDatabaseStatus };
