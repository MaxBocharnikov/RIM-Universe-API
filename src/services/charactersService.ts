import { StatusCodes } from 'http-status-codes';
import { isUUID } from 'validator';
import { HttpError, isStatus, parseCharacterInput, parseCharacterPatch } from '../lib';
import { Character, CharacterStats, CharacterStatus } from '../types';
import { characterRepository } from '../repositories';

export function list(filters?: { status?: string; species?: string }): Promise<Character[]> {
    if (filters?.status !== undefined) {
        if (!isStatus(filters.status)) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid status filter');
        }
    }
    if (filters?.species !== undefined) {
        const species = filters.species.trim();
        if (!species) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid species filter');
        }
    }
    return characterRepository.findAll(filters);
}

export async function getById(id: string): Promise<Character> {
    if (!isUUID(id)) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character ID');
    }
    const character = await characterRepository.getById(id);
    if (!character) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    return character;
}

export async function create(body: unknown): Promise<Character> {
    const input = parseCharacterInput(body);
    if (!input) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }
    return characterRepository.insert(input);
}

export async function replace(id: string, body: unknown): Promise<Character> {
    const found = await characterRepository.getById(id);
    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    const input = parseCharacterInput(body);
    if (!input) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }

    return characterRepository.updateById(id, input);
}

export async function patch(id: string, body: unknown): Promise<Character> {
    const found = await characterRepository.getById(id);
    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const patchData = parseCharacterPatch(body);
    if (!patchData) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid patch data');
    }

    return characterRepository.updateById(id, patchData);
}

export async function remove(id: string): Promise<void> {
    const found = await characterRepository.getById(id);

    if (!found) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const deleted = await characterRepository.deleteById(id);

    if (!deleted) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
}

export async function getStats(): Promise<CharacterStats> {
    const [total, rows] = await Promise.all([
        characterRepository.countALL(),
        characterRepository.countByStatus(),
    ]);
    const byStatus: Record<CharacterStatus, number> = {
        alive: 0,
        dead: 0,
        unknown: 0,
    };
    for (const { status, count } of rows) {
        byStatus[status] = count;
    }

    return { total, byStatus };
}
