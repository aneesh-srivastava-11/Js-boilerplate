import express from 'express';
import * as authController from './controller.js';
import * as authSchema from './schema.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { authLimiter } from '../../middlewares/rateLimiter.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', authLimiter, validate(authSchema.registerSchema), authController.register);
router.post('/login', authLimiter, validate(authSchema.loginSchema), authController.login);
router.post('/refresh-tokens', validate(authSchema.refreshTokenSchema), authController.refreshToken);
router.post('/logout', authenticate, authController.logout);

export default router;
