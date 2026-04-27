import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:3001";
const testEmail = `character-test-${Date.now()}@example.com`;
const testPassword = "TestPass123!";
const characterName = "TestHero";

const prisma = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL!,
    }),
});

type JsonObject = Record<string, unknown>;

async function requestJson(path: string, options: RequestInit = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const text = await response.text();
    const body = text ? JSON.parse(text) as unknown : null;

    return { response, body };
}

function expectStatus(label: string, actual: number, expected: number) {
    if (actual !== expected) {
        throw new Error(`${label}: expected ${expected}, got ${actual}`);
    }

    console.log(`[PASS] ${label}`);
}

function expectObject(body: unknown, label: string): JsonObject {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new Error(`${label}: expected JSON object`);
    }

    return body as JsonObject;
}

function expectString(value: unknown, label: string): string {
    if (typeof value !== "string" || value.length === 0) {
        throw new Error(`${label}: expected non-empty string`);
    }

    return value;
}

async function cleanup() {
    await prisma.character.deleteMany({
        where: {
            user: {
                email: testEmail,
            },
        },
    });

    await prisma.user.deleteMany({
        where: {
            email: testEmail,
        },
    });
}

async function main() {
    console.log(`Testing character API at ${API_BASE_URL}`);

    try {
        const health = await requestJson("/health");
        expectStatus("GET /health", health.response.status, 200);

        const unauthenticatedCharacter = await requestJson("/me/character");
        expectStatus("GET /me/character without token", unauthenticatedCharacter.response.status, 401);

        const invalidTokenCharacter = await requestJson("/me/character", {
            headers: {
                Authorization: "Bearer invalid-token",
            },
        });
        expectStatus("GET /me/character with invalid token", invalidTokenCharacter.response.status, 401);

        const signup = await requestJson("/auth/signup", {
            method: "POST",
            body: JSON.stringify({
                email: testEmail,
                password: testPassword,
            }),
        });
        expectStatus("POST /auth/signup", signup.response.status, 201);

        const login = await requestJson("/auth/login", {
            method: "POST",
            body: JSON.stringify({
                email: testEmail,
                password: testPassword,
            }),
        });
        expectStatus("POST /auth/login", login.response.status, 200);

        const loginBody = expectObject(login.body, "login response");
        const token = expectString(loginBody.token, "login token");

        const beforeCreate = await requestJson("/me/character", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        expectStatus("GET /me/character before create", beforeCreate.response.status, 404);

        const createCharacter = await requestJson("/me/character", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                name: characterName,
            }),
        });
        expectStatus("POST /me/character", createCharacter.response.status, 200);

        const createBody = expectObject(createCharacter.body, "create character response");
        const newCharacter = expectObject(createBody.newCharacter, "created character");

        if (newCharacter.name !== characterName) {
            throw new Error(`created character name: expected ${characterName}, got ${String(newCharacter.name)}`);
        }
        console.log("[PASS] created character name");

        const afterCreate = await requestJson("/me/character", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        expectStatus("GET /me/character after create", afterCreate.response.status, 200);

        const fetchedCharacter = expectObject(afterCreate.body, "fetched character");
        if (fetchedCharacter.name !== characterName) {
            throw new Error(`fetched character name: expected ${characterName}, got ${String(fetchedCharacter.name)}`);
        }
        console.log("[PASS] fetched character name");

        const duplicateCreate = await requestJson("/me/character", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                name: "SecondHero",
            }),
        });
        expectStatus("POST /me/character duplicate", duplicateCreate.response.status, 409);

        console.log("Character API test passed.");
    } finally {
        await cleanup();
        await prisma.$disconnect();
    }
}

main().catch((error) => {
    console.error("Character API test failed.");
    console.error(error);
    process.exit(1);
});
