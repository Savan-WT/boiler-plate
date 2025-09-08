import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import dotenv from 'dotenv';
import redisClient from '../../redis/conn.js'; 

dotenv.config();

// Factory function to create a dynamic rate limiter
const redisRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  max = 20,
  prefix = 'rl:',
  message = "Too many requests. Please try again later."
} = {}) => {
  return rateLimit({
    windowMs,
    max,
    message: { message },
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
      sendCommand: (...args) => redisClient.call(...args), // ✅ redisClient now defined
      prefix,
    }),
  });
};

export default redisRateLimiter;
