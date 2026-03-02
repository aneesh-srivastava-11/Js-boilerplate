import { z } from 'zod';

export const getUsersSchema = z.object({
    query: z.object({
        role: z.enum(['USER', 'ADMIN']).optional(),
        page: z.string().regex(/^\d+$/).optional(),
        limit: z.string().regex(/^\d+$/).optional(),
    }),
});

export const getUserSchema = z.object({
    params: z.object({
        userId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId'),
    }),
});
