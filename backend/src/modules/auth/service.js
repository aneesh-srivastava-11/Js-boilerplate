import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../../config/index.js';
import * as authRepository from './repository.js';
import { ApiError } from '../../utils/ApiError.js';

export const register = async (userData) => {
    const existingUser = await authRepository.getUserByEmail(userData.email);
    if (existingUser) {
        throw new ApiError(400, 'Email already taken');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await authRepository.createUser({
        ...userData,
        password: hashedPassword,
    });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

export const login = async (email, password) => {
    const user = await authRepository.getUserByEmail(email);
    if (!user) {
        throw new ApiError(401, 'Incorrect email or password');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new ApiError(401, 'Incorrect email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

export const generateAuthTokens = (user) => {
    const accessTokenExpires = Math.floor(Date.now() / 1000) + (config.jwt.accessExpirationMinutes * 60);
    const refreshTokenExpires = Math.floor(Date.now() / 1000) + (config.jwt.refreshExpirationDays * 24 * 60 * 60);

    const accessToken = jwt.sign(
        { sub: user.id, role: user.role },
        config.jwt.secret,
        { expiresIn: config.jwt.accessExpirationMinutes * 60 }
    );

    const refreshToken = jwt.sign(
        { sub: user.id, role: user.role, type: 'refresh' },
        config.jwt.secret,
        { expiresIn: config.jwt.refreshExpirationDays * 24 * 60 * 60 }
    );

    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires,
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires,
        },
    };
};

export const refreshAuth = async (refreshToken) => {
    try {
        const payload = jwt.verify(refreshToken, config.jwt.secret);
        if (payload.type !== 'refresh') {
            throw new Error();
        }

        const user = await authRepository.getUserById(payload.sub);
        if (!user) {
            throw new Error();
        }

        return generateAuthTokens(user);
    } catch (err) {
        throw new ApiError(401, 'Please authenticate');
    }
};
