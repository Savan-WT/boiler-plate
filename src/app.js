import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import { applySecurityMiddlewares } from './middlewares/security.js';
import { initServices } from './loaders/initServices.js';

import routes from './routes/index.js';

dotenv.config();
const app = express();

// === Core Express Setup ===
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: process.env.ALLOWED_ORIGINS?.split(',') || '*' }));

// === Security Middleware (helmet, xss, hpp, etc.) ===
applySecurityMiddlewares(app);

// === Rate Limiting Middleware (Redis + Configurable) ===
// app.use(redisRateLimiter(defaultLimitParams));

// === API Routes ===
app.use('/api', routes);

// === Health Check ===
app.get('/', (req, res) => {
  res.send('🚀 Server is up and running!');
});

// === Startup & Services Initialization ===
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await initServices(); // OpenSearch + Redis + Sequelize + Alerting
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Critical startup failure:', err.message);
    process.exit(1);
  }
};

startServer();
