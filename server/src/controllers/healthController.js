const env = require('../config/env');
const { getDatabaseStatus } = require('../config/db');

/**
 * GET /api/health
 * Confirms the API server is running and reports database connection state.
 */
const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'VolunteerHub API',
    environment: env.nodeEnv,
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  });
};

module.exports = { getHealthStatus };
