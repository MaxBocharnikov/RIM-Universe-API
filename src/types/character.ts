export type CharacterStatus = 'alive' | 'dead' | 'unknown';
export type CharacterGender = 'male' | 'female' | 'genderless' | 'unknown';

export interface Character {
    id: number;
    name: string;
    status: CharacterStatus;
    species: string;
    location: string;
    gender: CharacterGender;
    age: number;
}

export type CharacterStatusStats = Record<CharacterStatus, number>;
export interface CharacterStats {
    total: number;
    byStatus: CharacterStatusStats;
}

export type CharacterInput = Omit<Character, 'id'>;
export type CharacterPatch = Partial<CharacterInput>;
