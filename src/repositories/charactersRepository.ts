import { pool } from '../lib';
import { Character, CharacterInput, CharacterPatch, CharacterStatus } from '../types';

type StatusCount = { status: CharacterStatus; count: number };

const CREATION_FIELDS = ['name', 'status', 'species', 'location', 'gender', 'age'] as const;

export async function findAll(filters?: {
    status?: string;
    species?: string;
}): Promise<Character[]> {
    const values = [];
    const conditions = [];

    if (filters?.status) {
        values.push(filters.status);
        conditions.push(`status=$${values.length}`);
    }

    if (filters?.species) {
        values.push(filters.species);
        conditions.push(`species ILIKE $${values.length}`);
    }

    let query = 'SELECT * FROM characters';

    if (conditions.length > 0) {
        query += ` WHERE ${conditions.join(' AND ')}`;
    }
    const result = await pool.query(query, values);
    return result.rows;
}

export async function getById(id: string): Promise<Character> {
    const query = 'SELECT * from characters WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
}

export async function countALL(): Promise<number> {
    const query = 'SELECT COUNT(*)::int from characters;';
    const result = await pool.query(query);
    return result.rows[0].count;
}

export async function countByStatus(): Promise<StatusCount[]> {
    const query = 'SELECT status, COUNT(*)::int from characters GROUP BY status;';
    const result = await pool.query<StatusCount>(query);
    return result.rows;
}

export async function insert(input: CharacterInput): Promise<Character> {
    const query = `
        INSERT INTO characters (name, status, species, location, gender, age)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *    
    `;
    const values = [
        input.name,
        input.status,
        input.species,
        input.location,
        input.gender,
        input.age,
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
}

export async function updateById(
    id: string,
    input: CharacterInput | CharacterPatch,
): Promise<Character> {
    const values: Array<string | number> = [];
    const fields: string[] = [];
    for (const key of CREATION_FIELDS) {
        const value = input[key];
        if (value) {
            values.push(value);
            fields.push(`${key} = $${values.length + 1}`);
        }
    }

    const query = `
        UPDATE characters
        SET ${fields.join(', ')}
        WHERE id = $1
        RETURNING *;
    `;

    const result = await pool.query(query, [id, ...values]);
    return result.rows[0];
}

export async function deleteById(id: string): Promise<boolean> {
    const query = 'DELETE FROM characters WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount === 1;
}
