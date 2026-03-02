import { sendSuccess } from '../../utils/response.js';

export const checkHealth = (req, res) => {
    sendSuccess(res, 200, 'Server is healthy', {
        uptime: process.uptime(),
        timestamp: Date.now()
    });
};
