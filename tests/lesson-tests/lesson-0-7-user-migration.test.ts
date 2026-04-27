import { assertIncludes, assertServerFile, defineLessonTest, readServerFile, runCommand } from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-7",
    title: "Initial User migration",
    run() {
        const migrationPath = "prisma/migrations/20260422102628_init_user/migration.sql";
        assertServerFile(migrationPath);

        const migration = readServerFile(migrationPath);
        assertIncludes(migration, 'CREATE TABLE "User"', "User table migration exists");
        assertIncludes(migration, 'CREATE UNIQUE INDEX "User_email_key"', "User email unique index migration exists");

        runCommand("npx prisma migrate status", "npx", ["prisma", "migrate", "status"]);
    },
});
