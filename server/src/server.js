const app = require('./app');
const env = require('./config/env');
const { connectDB } = require('./config/db');

const startServer = async () => {
  await connectDB();

  app.listen(env.port, () => {
    console.log(`[Server] VolunteerHub API running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
};

startServer();
