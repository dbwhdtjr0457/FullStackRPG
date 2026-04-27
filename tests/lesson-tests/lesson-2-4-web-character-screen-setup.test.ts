import assert from "node:assert/strict";
import {
    assertIncludes,
    assertRepoFile,
    defineLessonTest,
    readRepoFile,
    runRepoCommand,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-4",
    title: "Web character screen setup",
    pending: true,
    run() {
        assertRepoFile("apps/web/package.json");
        assertRepoFile("apps/web/index.html");
        assertRepoFile("apps/web/tsconfig.json");
        assertRepoFile("apps/web/src/main.tsx");
        assertRepoFile("apps/web/src/App.tsx");

        const packageJson = JSON.parse(readRepoFile("apps/web/package.json")) as {
            scripts?: Record<string, string>;
            dependencies?: Record<string, string>;
            devDependencies?: Record<string, string>;
        };

        assert.equal(packageJson.scripts?.dev, "vite");
        assert.equal(packageJson.scripts?.build, "tsc -b && vite build");
        assert.ok(packageJson.dependencies?.react, "apps/web should depend on react");
        assert.ok(packageJson.dependencies?.["react-dom"], "apps/web should depend on react-dom");
        assert.ok(packageJson.devDependencies?.vite, "apps/web should depend on vite for local development");
        assert.ok(packageJson.devDependencies?.typescript, "apps/web should depend on typescript");
        assert.ok(packageJson.devDependencies?.["@vitejs/plugin-react"], "apps/web should use the Vite React plugin");

        const appSource = readRepoFile("apps/web/src/App.tsx");
        assertIncludes(appSource, "Character", "App introduces a character screen placeholder");

        runRepoCommand("apps/web npm run build", "apps/web", "npm", ["run", "build"]);
    },
});
