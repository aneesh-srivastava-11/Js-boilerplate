import { config } from '../config/index.js';
import { logger } from '../lib/logger.js';
import { ApiError } from '../utils/ApiError.js';
import { sendError } from '../utils/response.js';

export const notFoundHandler = (req, res, next) => {
    next(new ApiError(404, 'Not found'));
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;

    if (!err.isOperational) {
        statusCode = 500;
        message = config.env === 'development' ? err.message : 'Internal Server Error';
        logger.error(err);
    }

    res.locals.errorMessage = err.message;

    const formattedStatusCode = statusCode || 500;

    sendError(res, formattedStatusCode, message, config.env === 'development' ? [err.stack] : null);
};
