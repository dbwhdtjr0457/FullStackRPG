import assert from "node:assert/strict";
import { signupAndLogin } from "./_api";
import { cleanupUserByEmail } from "./_db";
import {
    assertIncludes,
    defineLessonTest,
    expectStatus,
    readServerFile,
    requestJson,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-3",
    title: "Character API validation",
    requiresServer: true,
    async run() {
        const source = readServerFile("src/index.ts");
        assertIncludes(source, "Number(res.locals.auth.sub)", "character routes convert JWT sub to number");

        const missingNameUser = await signupAndLogin("lesson-2-3-missing-name");
        try {
            const missingName = await requestJson("/me/character", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${missingNameUser.token}`,
                },
                body: JSON.stringify({}),
            });
            expectStatus("POST /me/character missing name", missingName.response.status, 400);
        } finally {
            await cleanupUserByEmail(missingNameUser.email);
        }

        const blankNameUser = await signupAndLogin("lesson-2-3-blank-name");
        try {
            const blankName = await requestJson("/me/character", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${blankNameUser.token}`,
                },
                body: JSON.stringify({
                    name: "   ",
                }),
            });
            expectStatus("POST /me/character blank name", blankName.response.status, 400);
        } finally {
            await cleanupUserByEmail(blankNameUser.email);
        }

        const validNameUser = await signupAndLogin("lesson-2-3-valid-name");
        try {
            const validName = await requestJson("/me/character", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${validNameUser.token}`,
                },
                body: JSON.stringify({
                    name: "PolishedHero",
                }),
            });
            expectStatus("POST /me/character valid name still works", validName.response.status, 200);
        } finally {
            await cleanupUserByEmail(validNameUser.email);
        }

        assert.ok(true, "Lesson 2.3 validation checks completed");
    },
});
