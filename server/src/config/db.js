const dns = require('dns');
const mongoose = require('mongoose');
const env = require('./env');

/**
 * Connects to MongoDB Atlas using Mongoose.
 * Throws an error if MONGODB_URI is missing/placeholder or connection fails.
 */
const connectDB = async () => {
  if (!env.mongodbUri || env.mongodbUri.includes('<username>')) {
    throw new Error(
      'MONGODB_URI is not configured. Copy server/.env.example to server/.env and add your MongoDB Atlas URI.'
    );
  }

  // Some local ISP DNS resolvers block SRV queries; configure public resolvers for mongodb+srv URIs
  if (env.mongodbUri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }

  const conn = await mongoose.connect(env.mongodbUri);
  console.log('MongoDB connected successfully.');
  return conn;
};

const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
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

module.exports = { connectDB, disconnectDB, getDatabaseStatus };
