import helmet from 'helmet';
import xss from 'xss-clean';
import hpp from 'hpp';
import { sanitizeHeaders } from './sanitizeHeaders.js';
import mongoSanitize from 'express-mongo-sanitize';

export const applySecurityMiddlewares = (app) => {
  // 🔐 Helmet – Secure HTTP Headers
  // app.use(helmet({
  //   contentSecurityPolicy: {
  //     directives: {
  //       defaultSrc: ["'self'"],
  //       scriptSrc: ["'self'", 'https:'],
  //       styleSrc: ["'self'", 'https:', "'unsafe-inline'"],
  //       imgSrc: ["'self'", 'data:', 'https:'],
  //       connectSrc: ["'self'", 'https:'],
  //       fontSrc: ["'self'", 'https:', 'data:'],
  //       objectSrc: ["'none'"],
  //       upgradeInsecureRequests: [],
  //     },
  //   },
  //   referrerPolicy: { policy: 'no-referrer' },
  //   crossOriginResourcePolicy: { policy: 'same-origin' },
  // }));
  app.use(helmet())

  // 🛡 Prevent HTTP Parameter Pollution (Duplicate query params)
  // app.use(hpp({
  //   whitelist: ['page', 'limit'], // Optionally whitelist query params that can be duplicated (pagination settings)
  // }));
  app.use(hpp())

  // 🧼 Prevent XSS attacks through body, query, and params
  app.use(xss({
    whiteList: ['b', 'i', 'em', 'strong'], // Allow specific HTML tags if needed
    stripIgnoreTag: true, // Strip ignored tags completely
    stripIgnoreTagBody: ['script', 'style'], // Completely strip script and style tags
  }));


  // 🧼 Sanitize user input to prevent NoSQL injection and general injection vectors
  app.use(mongoSanitize());

  // Sanitize headers manually
  app.use(sanitizeHeaders);
};
