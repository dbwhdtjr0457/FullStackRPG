import { assertRepoDirectory, defineLessonTest } from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-1",
    title: "Project folder structure",
    run() {
        assertRepoDirectory("apps");
        assertRepoDirectory("apps/server");
        assertRepoDirectory("apps/web");
        assertRepoDirectory("prisma");
        assertRepoDirectory("docs");
    },
});
