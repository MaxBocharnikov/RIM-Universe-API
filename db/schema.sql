CREATE TYPE character_status as ENUM ('alive', 'dead', 'unknown');
CREATE TYPE character_gender as ENUM('male', 'female', 'genderless', 'unknown');

CREATE TABLE IF NOT EXISTS characters (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT NOT NULL,
    status      character_status NOT NULL,
    species     TEXT NOT NULL,
    location    TEXT NOT NULL,
    gender      character_gender NOT NULL,
    age         INTEGER NOT NULL CHECK (age >= 0)
);

CREATE INDEX IF NOT EXISTS characters_status_idx on characters(status);
CREATE INDEX IF NOT EXISTS characters_species_idx on characters(species);
