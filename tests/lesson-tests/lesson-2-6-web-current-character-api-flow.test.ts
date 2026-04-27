import {
    assertIncludes,
    assertMatches,
    assertRepoFile,
    defineLessonTest,
    readRepoFile,
    runRepoCommand,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-6",
    title: "Web current character API flow",
    pending: true,
    run() {
        assertRepoFile("apps/web/src/api.ts");
        assertRepoFile("apps/web/src/App.tsx");

        const apiSource = readRepoFile("apps/web/src/api.ts");

        assertMatches(apiSource, /export\s+type\s+Character/, "API helper defines the Character response type");
        assertMatches(
            apiSource,
            /export\s+(async\s+function\s+getCurrentCharacter|const\s+getCurrentCharacter)/,
            "API helper exports getCurrentCharacter",
        );
        assertIncludes(apiSource, "/me/character", "API helper can call the current character endpoint");
        assertIncludes(apiSource, "Authorization", "Current character request sends an Authorization header");
        assertIncludes(apiSource, "Bearer", "Current character request uses the Bearer token scheme");
        assertIncludes(apiSource, "response.status === 404", "API helper handles missing character as a known state");
        assertIncludes(apiSource, "return null", "Missing character returns null instead of throwing");
        assertIncludes(apiSource, "response.ok", "Current character helper checks non-OK responses");

        const appSource = readRepoFile("apps/web/src/App.tsx");

        assertIncludes(appSource, "useEffect", "App loads character data when auth state changes");
        assertMatches(appSource, /from\s+["']\.\/api(?:\.ts)?["']/, "App imports from the API helper");
        assertIncludes(appSource, "getCurrentCharacter", "App calls the current character API helper");
        assertMatches(appSource, /setCharacter/, "App stores loaded character state");
        assertMatches(appSource, /token/i, "App uses the stored auth token for protected requests");
        assertIncludes(appSource, "캐릭터", "App shows character-related UI state");

        runRepoCommand("apps/web npm run build", "apps/web", "npm", ["run", "build"]);
    },
});
