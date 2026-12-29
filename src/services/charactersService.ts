import { StatusCodes } from 'http-status-codes';
import { Prisma } from '@prisma/client';
import { isUUID } from 'validator';
import { HttpError, isStatus, parseCharacterInput, parseCharacterPatch, repository } from '../lib';
import { Character, CharacterStats, CharacterStatus } from '../types';

const characterRepository = repository.character;

export function list(filters?: { status?: string; species?: string }): Promise<Character[]> {
    const where: Prisma.CharacterWhereInput = {};
    if (filters?.status !== undefined) {
        if (!isStatus(filters.status)) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid status filter');
        }
        where.status = filters.status;
    }
    if (filters?.species !== undefined) {
        const species = filters.species.trim();
        if (!species) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid species filter');
        }
        where.species = { contains: species, mode: 'insensitive' };
    }
    return characterRepository.findMany({ where });
}

export async function getById(id: string): Promise<Character> {
    if (!isUUID(id)) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character ID');
    }
    const character = await characterRepository.findUnique({ where: { id } });
    if (!character) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    return character;
}

export async function create(body: unknown): Promise<Character> {
    const data = parseCharacterInput(body);
    if (!data) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }
    return characterRepository.create({ data });
}

export async function replace(id: string, body: unknown): Promise<Character> {
    const found = await characterRepository.findUnique({ where: { id } });
    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    const data = parseCharacterInput(body);
    if (!data) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }

    return characterRepository.update({
        where: { id },
        data,
    });
}

export async function patch(id: string, body: unknown): Promise<Character> {
    const found = await characterRepository.findUnique({ where: { id } });
    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const data = parseCharacterPatch(body);
    if (!data) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid patch data');
    }

    return characterRepository.update({
        where: { id },
        data,
    });
}

export async function remove(id: string): Promise<void> {
    const found = await characterRepository.findUnique({ where: { id } });

    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const deleted = await characterRepository.delete({ where: { id } });

    if (!deleted) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
}

export async function getStats(): Promise<CharacterStats> {
    const [total, rows] = await Promise.all([
        characterRepository.count(),
        characterRepository.groupBy({
            by: ['status'],
            _count: true,
        }),
    ]);
    const byStatus: Record<CharacterStatus, number> = {
        alive: 0,
        dead: 0,
        unknown: 0,
    };
    for (const { status, _count } of rows) {
        byStatus[status] = _count;
    }

    return { total, byStatus };
}
