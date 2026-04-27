import assert from "node:assert/strict";
import { signupAndLogin } from "./_api";
import { cleanupUserByEmail } from "./_db";
import {
    defineLessonTest,
    expectNumber,
    expectObject,
    expectStatus,
    requestJson,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-2",
    title: "Current character API",
    requiresServer: true,
    async run() {
        const { email, token } = await signupAndLogin("lesson-2-2");
        const characterName = "TestHero";

        try {
            const unauthenticatedCharacter = await requestJson("/me/character");
            expectStatus("GET /me/character without token", unauthenticatedCharacter.response.status, 401);

            const invalidTokenCharacter = await requestJson("/me/character", {
                headers: {
                    Authorization: "Bearer invalid-token",
                },
            });
            expectStatus("GET /me/character invalid token", invalidTokenCharacter.response.status, 401);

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
            assert.equal(newCharacter.name, characterName);
            expectNumber(newCharacter.userId, "created character userId");

            const afterCreate = await requestJson("/me/character", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            expectStatus("GET /me/character after create", afterCreate.response.status, 200);

            const fetchedCharacter = expectObject(afterCreate.body, "fetched character");
            assert.equal(fetchedCharacter.name, characterName);
            assert.equal(fetchedCharacter.userId, newCharacter.userId);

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
        } finally {
            await cleanupUserByEmail(email);
        }
    },
});
