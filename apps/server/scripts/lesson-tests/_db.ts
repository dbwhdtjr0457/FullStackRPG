import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export function createPrismaClient() {
    return new PrismaClient({
        adapter: new PrismaPg({
            connectionString: process.env.DATABASE_URL!,
        }),
    });
}

export async function cleanupUserByEmail(email: string) {
    const prisma = createPrismaClient();

    try {
        await prisma.character.deleteMany({
            where: {
                user: {
                    email,
                },
            },
        });

        await prisma.user.deleteMany({
            where: {
                email,
            },
        });
    } finally {
        await prisma.$disconnect();
    }
}
