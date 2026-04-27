import assert from "node:assert/strict";
import {
    assertIncludes,
    assertServerFile,
    defineLessonTest,
    readPackageJson,
    readServerFile,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-0-2",
    title: "Server package, TypeScript config, and entry file",
    run() {
        assertServerFile("package.json");
        assertServerFile("tsconfig.json");
        assertServerFile("src/index.ts");

        const packageJson = readPackageJson();
        const scripts = packageJson.scripts as Record<string, string>;
        assert.equal(scripts.build, "tsc -p tsconfig.json");
        assert.equal(scripts.start, "tsx src/index.ts");
        assert.equal(scripts.dev, "tsx watch src/index.ts");

        const tsconfig = JSON.parse(readServerFile("tsconfig.json")) as {
            compilerOptions: Record<string, unknown>;
        };
        assert.equal(tsconfig.compilerOptions.strict, true);
        assert.equal(tsconfig.compilerOptions.module, "NodeNext");
        assert.equal(tsconfig.compilerOptions.moduleResolution, "NodeNext");

        const serverEntry = readServerFile("src/index.ts");
        assertIncludes(serverEntry, "import express", "server imports express");
        assertIncludes(serverEntry, "app.listen", "server starts listening");
    },
});
