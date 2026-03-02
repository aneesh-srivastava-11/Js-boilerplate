import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import pinoHttp from 'pino-http';
import { logger } from './lib/logger.js';
import { config } from './config/index.js';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware.js';
import coreRouter from './modules/core/router.js';
import authRouter from './modules/auth/router.js';
import usersRouter from './modules/users/router.js';

export const app = express();

// Set security HTTP headers
app.use(helmet());

// Parse json request body
app.use(express.json());

// Parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

// Enable CORS
app.use(cors({
    origin: config.env === 'production' ? config.clientUrl || 'http://localhost:5173' : 'http://localhost:5173',
    credentials: true
}));

// HTTP request logger
app.use(pinoHttp({ logger }));

// API v1 routes
const v1Router = express.Router();
v1Router.use('/core', coreRouter);
v1Router.use('/auth', authRouter);
v1Router.use('/users', usersRouter);

app.use('/api/v1', v1Router);

// Handle unknown routes
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);
