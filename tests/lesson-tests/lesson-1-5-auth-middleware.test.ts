import assert from "node:assert/strict";
import { signupAndLogin } from "./_api";
import { cleanupUserByEmail } from "./_db";
import { defineLessonTest, expectObject, expectStatus, requestJson } from "./_helpers";

export default defineLessonTest({
    id: "lesson-1-5",
    title: "JWT auth middleware and /me",
    requiresServer: true,
    async run() {
        const { email, token } = await signupAndLogin("lesson-1-5");

        try {
            const noToken = await requestJson("/me");
            expectStatus("GET /me without token", noToken.response.status, 401);

            const invalidToken = await requestJson("/me", {
                headers: {
                    Authorization: "Bearer invalid-token",
                },
            });
            expectStatus("GET /me invalid token", invalidToken.response.status, 401);

            const validToken = await requestJson("/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            expectStatus("GET /me valid token", validToken.response.status, 200);

            const body = expectObject(validToken.body, "/me response");
            const auth = expectObject(body.auth, "/me auth payload");
            assert.equal(auth.email, email);
            assert.ok(auth.sub, "/me should expose verified subject");
        } finally {
            await cleanupUserByEmail(email);
        }
    },
});
