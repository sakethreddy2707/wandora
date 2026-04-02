require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { connectKafka } = require('./config/kafka');
const logger = require('./config/logger');

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  await connectKafka();
  app.listen(PORT, () => {
    logger.info(`Wandora server running on port ${PORT}`);
  });
};

start().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1);
});
