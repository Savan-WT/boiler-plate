import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

// Create a new Redis instance
const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    username: process.env.REDIS_USER, // Optional, for Redis with ACL support
    password: process.env.REDIS_PASSWORD,
    tls: process.env.REDIS_TLS === 'true' ? {} : undefined, // Enable SSL/TLS if specified in .env
  });
  

// Connection success
redis.on('connect', () => {
  console.log('✅ Secure Redis connected');
});

// Handle reconnection attempts
redis.on('reconnecting', () => {
  console.warn('⚠️ Redis reconnecting...');
});

// Detect unexpected close
redis.on('end', async () => {
  console.error('❌ Redis connection closed unexpectedly.');
//   await sendAlertEmail(
//     '🚨 Redis Connection Alert',
//     'Redis connection has closed unexpectedly on the production server.'
//   );
});

// Catch errors
redis.on('error', async (err) => {
  console.error('❌ Redis error:', err.message);
//   await sendAlertEmail(
//     '🚨 Redis Error Alert',
//     `Redis encountered an error:\n\n${err.message}`
//   );
});

export default redis;
