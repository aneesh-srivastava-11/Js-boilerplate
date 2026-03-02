import { prisma } from '../../lib/prisma.js';

export const findUsers = async (filter, options) => {
    const { skip, limit } = options;

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            where: filter,
            skip,
            take: limit,
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                createdAt: true,
            },
        }),
        prisma.user.count({ where: filter }),
    ]);

    return { users, total };
};

export const findUserById = async (id) => {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
        },
    });
};
