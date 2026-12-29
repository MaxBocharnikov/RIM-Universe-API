import { type Character, CharacterStatus, CharacterGender } from '@prisma/client';

export { type Character, CharacterStatus, CharacterGender };

export type CharacterStatusStats = Record<CharacterStatus, number>;

export interface CharacterStats {
    total: number;
    byStatus: CharacterStatusStats;
}

export type CharacterInput = Omit<Character, 'id'>;
export type CharacterPatch = Partial<CharacterInput>;
