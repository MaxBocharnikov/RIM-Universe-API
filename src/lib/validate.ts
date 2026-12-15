import type {
    CharacterGender,
    CharacterInput,
    CharacterPatch,
    CharacterStatus,
} from '../data/characters';

const STATUSES: CharacterStatus[] = ['alive', 'dead', 'unknown'];
const GENDERS: CharacterGender[] = ['male', 'female', 'genderless', 'unknown'];

function isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
}

export function isStatus(value: unknown): value is CharacterStatus {
    return typeof value === 'string' && STATUSES.some((status) => status === value);
}

function isGender(value: unknown): value is CharacterGender {
    return typeof value === 'string' && GENDERS.some((gender) => gender === value);
}

function isAge(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseCharacterInput(body: unknown): CharacterInput | null {
    if (!isRecord(body)) return null;

    if (
        !isNonEmptyString(body.name) ||
        !isStatus(body.status) ||
        !isNonEmptyString(body.species) ||
        !isNonEmptyString(body.location) ||
        !isGender(body.gender) ||
        !isAge(body.age)
    ) {
        return null;
    }

    return {
        name: body.name.trim(),
        status: body.status,
        species: body.species.trim(),
        location: body.location.trim(),
        gender: body.gender,
        age: body.age,
    };
}

export function parseCharacterPatch(body: unknown): CharacterPatch | null {
    if (!isRecord(body)) return null;

    if ('id' in body) return null;

    const patch: CharacterPatch = {};

    if ('name' in body) {
        if (!isNonEmptyString(body.name)) return null;
        patch.name = body.name.trim();
    }

    if ('status' in body) {
        if (!isStatus(body.status)) return null;
        patch.status = body.status;
    }

    if ('species' in body) {
        if (!isNonEmptyString(body.species)) return null;
        patch.species = body.species.trim();
    }

    if ('location' in body) {
        if (!isNonEmptyString(body.location)) return null;
        patch.location = body.location.trim();
    }

    if ('gender' in body) {
        if (!isGender(body.gender)) return null;
        patch.gender = body.gender;
    }

    if ('age' in body) {
        if (!isAge(body.age)) return null;
        patch.age = body.age;
    }

    return Object.keys(patch).length > 0 ? patch : null;
}
