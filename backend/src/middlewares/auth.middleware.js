import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { ApiError } from '../utils/ApiError.js';
import { prisma } from '../lib/prisma.js';
import { catchAsync } from '../utils/catchAsync.js';

export const authenticate = catchAsync(async (req, res, next) => {
    let token = req.cookies.accessToken;

    // Fallback for Authorization header (e.g. for Postman testing without cookies)
    const authHeader = req.headers.authorization;
    if (!token && authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    }

    if (!token) {
        throw new ApiError(401, 'Please authenticate');
    }
    try {
        const payload = jwt.verify(token, config.jwt.secret);

        const user = await prisma.user.findUnique({ where: { id: payload.sub } });
        if (!user) {
            throw new ApiError(401, 'Please authenticate');
        }

        req.user = user;
        next();
    } catch (err) {
        throw new ApiError(401, 'Please authenticate');
    }
});

export const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new ApiError(403, 'Forbidden'));
        }
        next();
    };
};

export const requireOwnership = (resourceIdParamName, repositoryFn) => {
    return catchAsync(async (req, res, next) => {
        const resourceId = req.params[resourceIdParamName];

        if (!resourceId) return next(new ApiError(400, `Missing param ${resourceIdParamName}`));

        // Abstract check for ownership: pass a repository function to find resource owner id
        const resource = await repositoryFn(resourceId);

        if (!resource) return next(new ApiError(404, 'Resource not found'));

        // If user is ADMIN, maybe skip checking? Optional.
        if (req.user.role === 'ADMIN') return next();

        const ownerId = resource.userId || resource.authorId || resource.ownerId;

        if (ownerId && ownerId.toString() !== req.user.id.toString()) {
            return next(new ApiError(403, 'Forbidden. You do not own this resource.'));
        }

        next();
    });
};
