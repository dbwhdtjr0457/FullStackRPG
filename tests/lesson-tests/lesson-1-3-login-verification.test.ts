import { login, signup, TEST_PASSWORD } from "./_api";
import { cleanupUserByEmail } from "./_db";
import { defineLessonTest, expectStatus, uniqueEmail } from "./_helpers";

export default defineLessonTest({
    id: "lesson-1-3",
    title: "Login credential verification",
    requiresServer: true,
    async run() {
        const email = uniqueEmail("lesson-1-3");

        try {
            const signupResult = await signup(email, TEST_PASSWORD);
            expectStatus("POST /auth/signup", signupResult.response.status, 201);

            const validLogin = await login(email, TEST_PASSWORD);
            expectStatus("POST /auth/login valid credentials", validLogin.response.status, 200);

            const wrongPassword = await login(email, "WrongPass123!");
            expectStatus("POST /auth/login wrong password", wrongPassword.response.status, 401);

            const missingUser = await login(uniqueEmail("missing-user"), TEST_PASSWORD);
            expectStatus("POST /auth/login missing user", missingUser.response.status, 401);
        } finally {
            await cleanupUserByEmail(email);
        }
    },
});
