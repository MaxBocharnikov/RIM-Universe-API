import { PrismaClient, CharacterStatus, CharacterGender } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    await prisma.$transaction([
        prisma.character.deleteMany(),

        prisma.character.createMany({
            data: [
                {
                    id: '550e8400-e29b-41d4-a716-446655440001',
                    name: 'Rick Sanchez',
                    status: CharacterStatus.alive,
                    species: 'Human',
                    location: 'Earth (C-137)',
                    gender: CharacterGender.male,
                    age: 70,
                },
                {
                    id: '550e8400-e29b-41d4-a716-446655440002',
                    name: 'Morty Smith',
                    status: CharacterStatus.alive,
                    species: 'Human',
                    location: 'Earth (C-137)',
                    gender: CharacterGender.male,
                    age: 14,
                },
            ],
        }),
    ]);
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
