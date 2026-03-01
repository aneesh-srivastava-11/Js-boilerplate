import * as authService from './service.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendSuccess } from '../../utils/response.js';

export const register = catchAsync(async (req, res) => {
    const user = await authService.register(req.body);
    const tokens = authService.generateAuthTokens(user);

    sendSuccess(res, 201, 'User registered successfully', { user, tokens });
});

export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    const tokens = authService.generateAuthTokens(user);

    sendSuccess(res, 200, 'Login successful', { user, tokens });
});

export const refreshToken = catchAsync(async (req, res) => {
    const tokens = await authService.refreshAuth(req.body.refreshToken);

    sendSuccess(res, 200, 'Tokens refreshed successfully', { tokens });
});

export const logout = catchAsync(async (req, res) => {
    sendSuccess(res, 200, 'Logout successful');
});
