import { app } from './app.js';
import { config } from './config/index.js';
import { logger } from './lib/logger.js';
import { prisma } from './lib/prisma.js';

let server;

async function bootstrap() {
    try {
        await prisma.$connect();
        logger.info('Connected to MongoDB via Prisma');

        server = app.listen(config.port, () => {
            logger.info(`Server listening on port ${config.port} in ${config.env} mode`);
        });
    } catch (err) {
        logger.error({ err }, 'Failed to start server');
        process.exit(1);
    }
}

bootstrap();

const exitHandler = () => {
    if (server) {
        server.close(async () => {
            logger.info('Server closed');
            await prisma.$disconnect();
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
};

const unexpectedErrorHandler = (error) => {
    logger.error({ err: error }, 'Unexpected error');
    exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);
