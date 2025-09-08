// src/middlewares/sanitizeHeaders.js
import xss from 'xss';

export const sanitizeHeaders = (req, res, next) => {
  for (const key in req.headers) {
    if (typeof req.headers[key] === 'string') {
      req.headers[key] = xss(req.headers[key]);
    }
  }
  next();
};
