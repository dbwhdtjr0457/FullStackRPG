import assert from "node:assert/strict";
import { spawn, spawnSync, type ChildProcessWithoutNullStreams } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";

export const REPO_ROOT = process.cwd();
export const SERVER_ROOT = path.join(REPO_ROOT, "apps/server");
export const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:3001";

loadEnv({
    path: path.join(SERVER_ROOT, ".env"),
});

export type JsonObject = Record<string, unknown>;

export type LessonTest = {
    id: string;
    title: string;
    requiresServer?: boolean;
    pending?: boolean;
    run: () => Promise<void> | void;
};

type StartedServer = {
    close: () => Promise<void>;
};

export function defineLessonTest(test: LessonTest) {
    return test;
}

export async function runLessonTest(test: LessonTest) {
    console.log(`\n[LESSON] ${test.id} - ${test.title}`);
    await test.run();
    console.log(`[DONE] ${test.id}`);
}

export async function runWithOptionalServer(tests: LessonTest[]) {
    for (const test of tests) {
        const server = test.requiresServer ? await ensureServerRunning() : null;

        try {
            await runLessonTest(test);
        } finally {
            await server?.close();
        }
    }
}

export function pass(label: string) {
    console.log(`[PASS] ${label}`);
}

export function repoPath(relativePath: string) {
    return path.join(REPO_ROOT, relativePath);
}

export function serverPath(relativePath: string) {
    return path.join(SERVER_ROOT, relativePath);
}

export function assertRepoDirectory(relativePath: string) {
    const absolutePath = repoPath(relativePath);
    assert.ok(existsSync(absolutePath), `Expected ${relativePath} to exist`);
    assert.ok(statSync(absolutePath).isDirectory(), `Expected ${relativePath} to be a directory`);
    pass(`${relativePath} directory exists`);
}

export function assertRepoFile(relativePath: string) {
    const absolutePath = repoPath(relativePath);
    assert.ok(existsSync(absolutePath), `Expected ${relativePath} to exist`);
    assert.ok(statSync(absolutePath).isFile(), `Expected ${relativePath} to be a file`);
    pass(`${relativePath} file exists`);
}

export function assertServerFile(relativePath: string) {
    const absolutePath = serverPath(relativePath);
    assert.ok(existsSync(absolutePath), `Expected ${relativePath} to exist`);
    assert.ok(statSync(absolutePath).isFile(), `Expected ${relativePath} to be a file`);
    pass(`${relativePath} file exists`);
}

export function readRepoFile(relativePath: string) {
    return readFileSync(repoPath(relativePath), "utf8");
}

export function readServerFile(relativePath: string) {
    return readFileSync(serverPath(relativePath), "utf8");
}

export function assertIncludes(text: string, expected: string, label: string) {
    assert.ok(text.includes(expected), `${label}: expected to include ${expected}`);
    pass(label);
}

export function assertMatches(text: string, pattern: RegExp, label: string) {
    assert.match(text, pattern, label);
    pass(label);
}

export function readPackageJson() {
    return JSON.parse(readServerFile("package.json")) as JsonObject;
}

export function runCommand(label: string, command: string, args: string[]) {
    const result = spawnSync(command, args, {
        cwd: SERVER_ROOT,
        encoding: "utf8",
        env: process.env,
    });

    assert.equal(
        result.status,
        0,
        `${label} failed\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
    );
    pass(label);
}

export function runRepoCommand(label: string, cwdRelativePath: string, command: string, args: string[]) {
    const result = spawnSync(command, args, {
        cwd: repoPath(cwdRelativePath),
        encoding: "utf8",
        env: process.env,
    });

    assert.equal(
        result.status,
        0,
        `${label} failed\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`,
    );
    pass(label);
}

export async function requestJson(pathname: string, options: RequestInit = {}) {
    const response = await fetch(`${API_BASE_URL}${pathname}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const text = await response.text();
    const body = text ? JSON.parse(text) as unknown : null;

    return { response, body };
}

export function expectStatus(label: string, actual: number, expected: number) {
    assert.equal(actual, expected, `${label}: expected ${expected}, got ${actual}`);
    pass(label);
}

export function expectObject(body: unknown, label: string): JsonObject {
    assert.ok(body && typeof body === "object" && !Array.isArray(body), `${label}: expected JSON object`);
    pass(label);
    return body as JsonObject;
}

export function expectString(value: unknown, label: string): string {
    assert.equal(typeof value, "string", `${label}: expected string`);
    assert.ok((value as string).length > 0, `${label}: expected non-empty string`);
    pass(label);
    return value as string;
}

export function expectNumber(value: unknown, label: string): number {
    assert.equal(typeof value, "number", `${label}: expected number`);
    pass(label);
    return value as number;
}

export function uniqueEmail(prefix: string) {
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`;
}

async function ensureServerRunning(): Promise<StartedServer> {
    if (await isServerAvailable()) {
        return {
            close: async () => undefined,
        };
    }

    if (API_BASE_URL !== "http://localhost:3001") {
        throw new Error(`No server responded at ${API_BASE_URL}. Start it before running these tests.`);
    }

    const command = process.platform === "win32" ? "node_modules\\.bin\\tsx.cmd" : "node_modules/.bin/tsx";
    const server = spawn(command, ["src/index.ts"], {
        cwd: SERVER_ROOT,
        env: process.env,
        stdio: ["ignore", "pipe", "pipe"],
    });

    const output: string[] = [];
    collectServerOutput(server, output);

    try {
        await waitForServer(server, output);
    } catch (error) {
        server.kill("SIGINT");
        throw error;
    }

    return {
        close: async () => {
            if (server.exitCode !== null) {
                return;
            }

            await new Promise<void>((resolve) => {
                const timeout = setTimeout(resolve, 2_000);
                server.once("exit", () => {
                    clearTimeout(timeout);
                    resolve();
                });
                server.kill("SIGINT");
            });
        },
    };
}

function collectServerOutput(server: ChildProcessWithoutNullStreams, output: string[]) {
    server.stdout.on("data", (chunk) => {
        output.push(chunk.toString());
    });

    server.stderr.on("data", (chunk) => {
        output.push(chunk.toString());
    });
}

async function waitForServer(server: ChildProcessWithoutNullStreams, output: string[]) {
    const startedAt = Date.now();
    const timeoutMs = 10_000;

    while (Date.now() - startedAt < timeoutMs) {
        if (server.exitCode !== null) {
            throw new Error(`Server exited before tests could run:\n${output.join("")}`);
        }

        if (await isServerAvailable()) {
            return;
        }

        await new Promise((resolve) => setTimeout(resolve, 250));
    }

    throw new Error(`Timed out waiting for test server:\n${output.join("")}`);
}

async function isServerAvailable() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        return response.ok;
    } catch {
        return false;
    }
}
