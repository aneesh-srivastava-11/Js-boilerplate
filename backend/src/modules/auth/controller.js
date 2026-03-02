import * as authService from './service.js';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendSuccess } from '../../utils/response.js';

const cookieOptions = (expires) => ({
    httpOnly: true,
    secure: config.env === 'production',
    sameSite: 'strict',
    expires: new Date(expires * 1000)
});

export const register = catchAsync(async (req, res) => {
    const user = await authService.register(req.body);
    const tokens = authService.generateAuthTokens(user);

    res.cookie('accessToken', tokens.access.token, cookieOptions(tokens.access.expires));
    res.cookie('refreshToken', tokens.refresh.token, cookieOptions(tokens.refresh.expires));

    sendSuccess(res, 201, 'User registered successfully', { user });
});

export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    const tokens = authService.generateAuthTokens(user);

    res.cookie('accessToken', tokens.access.token, cookieOptions(tokens.access.expires));
    res.cookie('refreshToken', tokens.refresh.token, cookieOptions(tokens.refresh.expires));

    sendSuccess(res, 200, 'Login successful', { user });
});

export const refreshToken = catchAsync(async (req, res) => {
    // We expect the refresh token to be in the cookies now
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

    if (!incomingRefreshToken) {
        throw new Error('No refresh token provided');
    }

    const tokens = await authService.refreshAuth(incomingRefreshToken);

    res.cookie('accessToken', tokens.access.token, cookieOptions(tokens.access.expires));
    res.cookie('refreshToken', tokens.refresh.token, cookieOptions(tokens.refresh.expires));

    sendSuccess(res, 200, 'Tokens refreshed successfully');
});

export const logout = catchAsync(async (req, res) => {
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    sendSuccess(res, 200, 'Logout successful');
});
