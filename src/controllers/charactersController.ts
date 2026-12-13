import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { HttpError } from '../lib';
import { charactersService } from '../services';

type IdParams = { id: string };

function readQueryString(value: unknown, name: string): string | undefined {
    if (!value) return undefined;
    if (typeof value !== 'string') {
        throw new HttpError(StatusCodes.BAD_REQUEST, `Invalid ${name} filter`);
    }
    return value;
}

export function list(req: Request, res: Response): void {
    const filters: { status?: string; species?: string } = {};
    const status = readQueryString(req.query.status, 'status');
    if (status !== undefined) {
        filters.status = status;
    }
    const species = readQueryString(req.query.species, 'species');
    if (species !== undefined) {
        filters.species = species;
    }
    const characters = charactersService.list(filters);
    res.status(StatusCodes.OK).json(characters);
}

export function getById(req: Request<IdParams>, res: Response): void {
    const character = charactersService.getById(req.params.id);
    res.status(StatusCodes.OK).json(character);
}

export function create(req: Request, res: Response): void {
    const character = charactersService.create(req.body);
    res.status(StatusCodes.CREATED).json(character);
}

export function replace(req: Request<IdParams>, res: Response): void {
    const character = charactersService.replace(req.params.id, req.body);
    res.status(StatusCodes.OK).json(character);
}

export function patch(req: Request<IdParams>, res: Response): void {
    const character = charactersService.patch(req.params.id, req.body);
    res.status(StatusCodes.OK).json(character);
}

export function remove(req: Request<IdParams>, res: Response): void {
    charactersService.remove(req.params.id);
    res.sendStatus(StatusCodes.NO_CONTENT);
}

export function getStats(req: Request, res: Response): void {
    const stats = charactersService.getStats();
    res.status(StatusCodes.OK).json(stats);
}

export function methodNotAllowed(_req: Request, res: Response): void {
    res.status(StatusCodes.METHOD_NOT_ALLOWED).json({ error: 'Method not allowed' });
}
