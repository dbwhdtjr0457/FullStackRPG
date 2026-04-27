import { assertIncludes, assertMatches, assertServerFile, defineLessonTest, readServerFile, runCommand } from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-1",
    title: "Character model and ownership relation",
    run() {
        const schema = readServerFile("prisma/schema.prisma");

        assertMatches(schema, /model\s+User\s+\{[\s\S]*character\s+Character\?/, "User has optional Character relation");
        assertMatches(schema, /model\s+Character\s+\{[\s\S]*id\s+Int\s+@id\s+@default\(autoincrement\(\)\)/, "Character has id primary key");
        assertMatches(schema, /model\s+Character\s+\{[\s\S]*level\s+Int\s+@default\(1\)/, "Character has level default");
        assertMatches(schema, /model\s+Character\s+\{[\s\S]*userId\s+Int\s+@unique/, "Character userId is unique");
        assertMatches(schema, /model\s+Character\s+\{[\s\S]*user\s+User\s+@relation\(fields:\s*\[userId\],\s*references:\s*\[id\]\)/, "Character belongs to User by userId");

        const migrationPath = "prisma/migrations/20260426032449_add_character/migration.sql";
        assertServerFile(migrationPath);

        const migration = readServerFile(migrationPath);
        assertIncludes(migration, 'CREATE TABLE "Character"', "Character table migration exists");
        assertIncludes(migration, 'CREATE UNIQUE INDEX "Character_userId_key"', "Character userId unique migration exists");
        assertIncludes(migration, 'FOREIGN KEY ("userId") REFERENCES "User"("id")', "Character userId foreign key exists");

        runCommand("npx prisma validate", "npx", ["prisma", "validate"]);
    },
});
