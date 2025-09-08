import express from "express";
import { validateSchema } from "../../middlewares/validateSchema.js";
import { loginApiJoi, signUpApiJoi } from "../../utils/jois/authJois/index.js";
import { login, signup } from "../../controllers/auth/auth.js";
import redisRateLimiter from "../../services/rateLimiters/rateLimiterFactory.js";
import { signupLimitParams } from "../../configs/rateLimitingParams.js";

const authRoutes = express.Router()

authRoutes.post("/signup", redisRateLimiter(signupLimitParams), validateSchema(signUpApiJoi), signup )
authRoutes.post('/login', redisRateLimiter(signupLimitParams), validateSchema(loginApiJoi), login)

export default authRoutes