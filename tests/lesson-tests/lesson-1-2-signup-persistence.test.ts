import assert from "node:assert/strict";
import { signup, TEST_PASSWORD } from "./_api";
import { cleanupUserByEmail, createPrismaClient } from "./_db";
import { defineLessonTest, expectObject, expectStatus, uniqueEmail } from "./_helpers";

export default defineLessonTest({
    id: "lesson-1-2",
    title: "Signup persistence and password hashing",
    requiresServer: true,
    async run() {
        const email = uniqueEmail("lesson-1-2");

        try {
            const result = await signup(email, TEST_PASSWORD);
            expectStatus("POST /auth/signup persists user", result.response.status, 201);

            const body = expectObject(result.body, "signup response");
            assert.equal(body.email, email);
            assert.equal(body.passwordHash, undefined, "signup response should not expose passwordHash");

            const prisma = createPrismaClient();
            try {
                const user = await prisma.user.findUniqueOrThrow({
                    where: {
                        email,
                    },
                });

                assert.notEqual(user.passwordHash, TEST_PASSWORD, "stored passwordHash must not equal raw password");
                assert.match(user.passwordHash, /^[a-f0-9]+:[a-f0-9]+$/, "stored passwordHash should include salt and hash");
            } finally {
                await prisma.$disconnect();
            }
        } finally {
            await cleanupUserByEmail(email);
        }
    },
});
