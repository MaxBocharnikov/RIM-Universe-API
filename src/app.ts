import express from 'express';
import { healthRouter, charactersRouter } from './routes';
import { errorHandler, notFoundHandler, requestLogger } from './middleware';

export function createApp() {
    const app = express();

    app.use(express.json());
    app.use(requestLogger);

    app.use('/health', healthRouter);
    app.use('/characters', charactersRouter);

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}
