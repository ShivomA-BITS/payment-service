require('dotenv').config();
module.exports = {
  PORT: parseInt(process.env.PORT || '3004', 10),
  DATABASE_URL: process.env.DATABASE_URL || 'postgres://dev:dev@localhost:5432/payment-servicedb',
  SERVICE_NAME: process.env.SERVICE_NAME || 'payment-service',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
