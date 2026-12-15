import type { Request, Response, NextFunction } from 'express';
import { HttpError } from '../lib';

export function errorHandler(
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction,
): void {
    console.error(err);

    if (res.headersSent) return;

    const status = err instanceof HttpError ? err.status : 500;
    const message = err instanceof HttpError ? err.message : 'Internal server error';

    res.status(status).json({ error: message });
}
