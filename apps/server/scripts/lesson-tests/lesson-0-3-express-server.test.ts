import { defineLessonTest, expectObject, expectStatus, requestJson, runCommand } from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-3",
    title: "Express server runs",
    requiresServer: true,
    async run() {
        runCommand("npm run build", "npm", ["run", "build"]);

        const result = await requestJson("/");
        expectStatus("GET /", result.response.status, 200);

        const body = expectObject(result.body, "root response");
        if (body.message !== "서버 작동 중!") {
            throw new Error(`GET / message mismatch: ${String(body.message)}`);
        }
    },
});
