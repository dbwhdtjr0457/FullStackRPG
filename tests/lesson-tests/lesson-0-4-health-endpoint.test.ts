import { defineLessonTest, expectObject, expectStatus, requestJson } from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-4",
    title: "Health endpoint",
    requiresServer: true,
    async run() {
        const result = await requestJson("/health");
        expectStatus("GET /health", result.response.status, 200);

        const body = expectObject(result.body, "health response");
        if (body.ok !== true) {
            throw new Error("GET /health should return { ok: true }");
        }
    },
});
