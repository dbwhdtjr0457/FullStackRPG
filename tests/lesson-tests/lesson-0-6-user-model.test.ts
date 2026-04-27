import { assertMatches, defineLessonTest, readServerFile } from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-6",
    title: "User model",
    run() {
        const schema = readServerFile("prisma/schema.prisma");

        assertMatches(schema, /model\s+User\s+\{[\s\S]*id\s+Int\s+@id\s+@default\(autoincrement\(\)\)/, "User has id primary key");
        assertMatches(schema, /model\s+User\s+\{[\s\S]*email\s+String\s+@unique/, "User has unique email");
        assertMatches(schema, /model\s+User\s+\{[\s\S]*passwordHash\s+String/, "User stores passwordHash");
        assertMatches(schema, /model\s+User\s+\{[\s\S]*createdAt\s+DateTime\s+@default\(now\(\)\)/, "User has createdAt default");
    },
});
