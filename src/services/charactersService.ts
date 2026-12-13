import { randomUUID } from 'node:crypto';
import { StatusCodes } from 'http-status-codes';
import { characters, type Character, type CharacterStatus } from '../data/characters';
import { HttpError, parseCharacterInput, parseCharacterPatch } from '../lib';

const VALID_STATUSES: CharacterStatus[] = ['alive', 'dead', 'unknown'];

function findIndex(id: string): number {
    return characters.findIndex((c) => c.id === id);
}

export function list(filters?: { status?: string; species?: string }): Character[] {
    let result = characters;

    if (filters?.status !== undefined) {
        if (!VALID_STATUSES.includes(filters.status as CharacterStatus)) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid status filter');
        }
        result = result.filter((character) => character.status === filters.status);
    }

    if (filters?.species !== undefined) {
        const species = filters.species.trim();
        if (!species) {
            throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid species filter');
        }
        result = result.filter(
            (character) => character.species.toLowerCase() === species.toLowerCase(),
        );
    }

    return result;
}

export function getById(id: string): Character {
    const character = characters.find((character) => character.id === id);
    if (!character) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    return character;
}

export function create(body: unknown): Character {
    const input = parseCharacterInput(body);
    if (!input) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }

    const created: Character = { id: randomUUID(), ...input };
    characters.push(created);
    return created;
}

export function replace(id: string, body: unknown): Character {
    const index = findIndex(id);
    if (index === -1) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const input = parseCharacterInput(body);
    if (!input) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid character data');
    }

    characters[index] = { id, ...input };
    return characters[index];
}

export function patch(id: string, body: unknown): Character {
    const index = findIndex(id);
    const character = characters[index];
    if (index === -1 || !character) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }

    const patchData = parseCharacterPatch(body);
    if (!patchData) {
        throw new HttpError(StatusCodes.BAD_REQUEST, 'Invalid patch data');
    }

    characters[index] = { ...character, ...patchData };
    return characters[index];
}

export function remove(id: string): void {
    const index = findIndex(id);
    if (index === -1) {
        throw new HttpError(StatusCodes.NOT_FOUND, 'Character not found');
    }
    characters.splice(index, 1);
}

export function getStats(): { total: number; byStatus: Record<CharacterStatus, number> } {
    const byStatus: Record<CharacterStatus, number> = {
        alive: 0,
        dead: 0,
        unknown: 0,
    };

    for (const character of characters) {
        byStatus[character.status] += 1;
    }

    return { total: characters.length, byStatus };
}
