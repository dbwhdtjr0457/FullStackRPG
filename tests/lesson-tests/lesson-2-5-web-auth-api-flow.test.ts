import {
    assertIncludes,
    assertMatches,
    assertRepoFile,
    defineLessonTest,
    readRepoFile,
    runRepoCommand,
} from "./_helpers";

export default defineLessonTest({
    id: "lesson-2-5",
    title: "Web auth API flow setup",
    run() {
        assertRepoFile("apps/web/src/api.ts");
        assertRepoFile("apps/web/src/App.tsx");

        const apiSource = readRepoFile("apps/web/src/api.ts");

        assertIncludes(apiSource, "VITE_API_BASE_URL", "API helper reads the Vite API base URL");
        assertIncludes(apiSource, "http://localhost:3001", "API helper has a local backend fallback");
        assertMatches(apiSource, /export\s+(async\s+function\s+signup|const\s+signup)/, "API helper exports signup");
        assertMatches(apiSource, /export\s+(async\s+function\s+login|const\s+login)/, "API helper exports login");
        assertIncludes(apiSource, "/auth/signup", "API helper can call the signup endpoint");
        assertIncludes(apiSource, "/auth/login", "API helper can call the login endpoint");
        assertIncludes(apiSource, "fetch", "API helper uses fetch");
        assertMatches(apiSource, /method:\s*["']POST["']/, "Auth requests use POST");
        assertMatches(apiSource, /["']Content-Type["']\s*:\s*["']application\/json["']/, "Auth requests send JSON");
        assertIncludes(apiSource, "JSON.stringify", "Auth requests serialize JSON bodies");
        assertIncludes(apiSource, "response.ok", "API helper checks non-OK responses");

        const serverSource = readRepoFile("apps/server/src/index.ts");

        assertIncludes(serverSource, "Access-Control-Allow-Origin", "Server allows browser API requests");
        assertIncludes(serverSource, "OPTIONS", "Server handles CORS preflight requests");

        const appSource = readRepoFile("apps/web/src/App.tsx");

        assertIncludes(appSource, "useState", "App keeps auth form and token state");
        assertMatches(appSource, /from\s+["']\.\/api(?:\.ts)?["']/, "App imports the auth API helper");
        assertMatches(appSource, /<form[\s>]/, "App renders an auth form");
        assertMatches(appSource, /type=["']email["']/, "Auth form has an email input");
        assertMatches(appSource, /type=["']password["']/, "Auth form has a password input");
        assertIncludes(appSource, "signup", "App can submit signup");
        assertIncludes(appSource, "login", "App can submit login");
        assertMatches(appSource, /localStorage|token/i, "App keeps the login token for later character requests");

        runRepoCommand("apps/web npm run build", "apps/web", "npm", ["run", "build"]);
    },
});
