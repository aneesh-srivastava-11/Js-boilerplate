import { ApiError } from '../utils/ApiError.js';

export const validate = (schema) => (req, res, next) => {
    try {
        const parsedParams = schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });

        req.body = parsedParams.body;
        req.query = parsedParams.query;
        req.params = parsedParams.params;

        next();
    } catch (err) {
        if (err.name === 'ZodError') {
            const errorMessage = err.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
            return next(new ApiError(400, errorMessage));
        }
        next(err);
    }
};
