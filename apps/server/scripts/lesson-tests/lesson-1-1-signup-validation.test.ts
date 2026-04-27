import { defineLessonTest, expectStatus, requestJson } from "./_helpers";

export default defineLessonTest({
    id: "lesson-1-1",
    title: "Signup request validation",
    requiresServer: true,
    async run() {
        const missingEmail = await requestJson("/auth/signup", {
            method: "POST",
            body: JSON.stringify({
                password: "TestPass123!",
            }),
        });
        expectStatus("POST /auth/signup missing email", missingEmail.response.status, 400);

        const missingPassword = await requestJson("/auth/signup", {
            method: "POST",
            body: JSON.stringify({
                email: "missing-password@example.com",
            }),
        });
        expectStatus("POST /auth/signup missing password", missingPassword.response.status, 400);
    },
});
