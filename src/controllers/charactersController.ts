import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { charactersService } from '../services';

export function list(req: Request, res: Response): void {
    const filters: { status?: string; species?: string } = {};
    if (req.query.status) {
        filters.status = req.query.status as string;
    }
    if (req.query.species) {
        filters.species = req.query.species as string;
    }
    const characters = charactersService.list(filters);
    res.status(StatusCodes.OK).json(characters);
}

export function getById(req: Request, res: Response): void {
    const character = charactersService.getById(req.params.id as string);
    res.status(StatusCodes.OK).json(character);
}

export function create(req: Request, res: Response): void {
    const character = charactersService.create(req.body);
    res.status(StatusCodes.CREATED).json(character);
}

export function replace(req: Request, res: Response): void {
    const character = charactersService.replace(req.params.id as string, req.body);
    res.status(StatusCodes.OK).json(character);
}

export function patch(req: Request, res: Response): void {
    const character = charactersService.patch(req.params.id as string, req.body);
    res.status(StatusCodes.OK).json(character);
}

export function remove(req: Request, res: Response): void {
    charactersService.remove(req.params.id as string);
    res.sendStatus(StatusCodes.NO_CONTENT);
}

export function getStats(req: Request, res: Response): void {
    const stats = charactersService.getStats();
    res.status(StatusCodes.OK).json(stats);
}

export function methodNotAllowed(_req: Request, res: Response): void {
    res.status(StatusCodes.METHOD_NOT_ALLOWED).json({ error: 'Method not allowed' });
}
