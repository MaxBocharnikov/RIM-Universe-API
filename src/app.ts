import express from 'express';
import { healthRouter, charactersRouter } from './routes';
import { errorHandler, notFoundHandler, requestLogger } from './middleware';
import { pool } from './lib';

export function createApp() {
    const app = express();

    app.use(express.json());
    app.use(requestLogger);

    app.use('/health', healthRouter);
    app.use('/characters', charactersRouter);

    app.get('/db-test', async (req, res) => {
        try {
            const result = await pool.query('SELECT NOW()');
            res.json(result.rows[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Database connection error',
            });
        }
    });

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}
