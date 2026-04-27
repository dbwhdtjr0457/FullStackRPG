import {
    assertIncludes,
    assertServerFile,
    defineLessonTest,
    readPackageJson,
    readServerFile,
    runCommand,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-5",
    title: "Prisma setup",
    run() {
        assertServerFile("prisma/schema.prisma");
        assertServerFile("prisma.config.ts");
        assertServerFile(".env");

        const packageJson = readPackageJson();
        const devDependencies = packageJson.devDependencies as Record<string, string>;
        assertIncludes(Object.keys(devDependencies).join("\n"), "prisma", "prisma dev dependency exists");

        const schema = readServerFile("prisma/schema.prisma");
        assertIncludes(schema, "generator client", "Prisma generator exists");
        assertIncludes(schema, 'provider = "postgresql"', "PostgreSQL datasource exists");

        const config = readServerFile("prisma.config.ts");
        assertIncludes(config, 'schema: "prisma/schema.prisma"', "Prisma config points at schema");

        runCommand("npx prisma validate", "npx", ["prisma", "validate"]);
    },
});
