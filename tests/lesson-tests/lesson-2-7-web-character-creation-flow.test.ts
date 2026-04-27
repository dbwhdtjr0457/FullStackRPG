import {
    assertIncludes,
    assertMatches,
    assertRepoFile,
    defineLessonTest,
    readRepoFile,
    runRepoCommand,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-7",
    title: "Web character creation flow",
    pending: true,
    run() {
        assertRepoFile("apps/web/src/api.ts");
        assertRepoFile("apps/web/src/App.tsx");

        const apiSource = readRepoFile("apps/web/src/api.ts");

        assertMatches(
            apiSource,
            /export\s+(async\s+function\s+createCharacter|const\s+createCharacter)/,
            "API helper exports createCharacter",
        );
        assertMatches(
            apiSource,
            /createCharacter[\s\S]*\/me\/character/,
            "createCharacter calls the current character endpoint",
        );
        assertMatches(apiSource, /createCharacter[\s\S]*method:\s*["']POST["']/, "createCharacter uses POST");
        assertMatches(
            apiSource,
            /createCharacter[\s\S]*Authorization[\s\S]*Bearer/,
            "createCharacter sends a Bearer token",
        );
        assertMatches(
            apiSource,
            /createCharacter[\s\S]*["']Content-Type["']\s*:\s*["']application\/json["']/,
            "createCharacter sends JSON",
        );
        assertMatches(apiSource, /createCharacter[\s\S]*JSON\.stringify/, "createCharacter serializes the request body");
        assertMatches(apiSource, /createCharacter[\s\S]*name/, "createCharacter sends a character name");
        assertMatches(apiSource, /createCharacter[\s\S]*response\.ok/, "createCharacter checks non-OK responses");

        const appSource = readRepoFile("apps/web/src/App.tsx");

        assertIncludes(appSource, "createCharacter", "App calls the character creation API helper");
        assertMatches(appSource, /setCharacter/, "App stores the newly created character");
        assertMatches(appSource, /characterName|name/i, "App keeps character name input state");
        assertIncludes(appSource, "캐릭터", "App shows character creation UI state");

        runRepoCommand("apps/web npm run build", "apps/web", "npm", ["run", "build"]);
    },
});
