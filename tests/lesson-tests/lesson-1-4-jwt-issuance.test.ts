import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { login, signup, TEST_PASSWORD } from "./_api";
import { cleanupUserByEmail } from "./_db";
import { defineLessonTest, expectObject, expectStatus, expectString, uniqueEmail } from "./_helpers";

export default defineLessonTest({
    id: "lesson-1-4",
    title: "JWT issuance on login",
    requiresServer: true,
    async run() {
        const email = uniqueEmail("lesson-1-4");

        try {
            const signupResult = await signup(email, TEST_PASSWORD);
            expectStatus("POST /auth/signup", signupResult.response.status, 201);

            const loginResult = await login(email, TEST_PASSWORD);
            expectStatus("POST /auth/login", loginResult.response.status, 200);

            const body = expectObject(loginResult.body, "login response");
            const token = expectString(body.token, "login token");

            const decoded = jwt.verify(token, process.env.JWT_SECRET!) as jwt.JwtPayload;
            assert.equal(decoded.email, email);
            assert.ok(decoded.sub, "JWT should include sub");
            assert.ok(decoded.exp, "JWT should include exp");
        } finally {
            await cleanupUserByEmail(email);
        }
    },
});
