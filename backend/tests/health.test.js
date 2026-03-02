import request from 'supertest';
import { app } from '../src/app.js';

describe('Core Module - Health Check', () => {
    it('should return 200 and healthy message', async () => {
        const res = await request(app).get('/api/v1/core/health');

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.message).toBe('Server is healthy');
        expect(res.body.data).toHaveProperty('uptime');
        expect(res.body.data).toHaveProperty('timestamp');
    });
});
