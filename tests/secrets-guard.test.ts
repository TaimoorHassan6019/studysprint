// Secrets guard: fails `npm test` if a secret could reach GitHub or the browser.
// A leaked key or .env file in the repo means zero for the Git section.
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Files git tracks, plus new files that `git add .` would pick up. */
function repoFiles(): string[] {
  return execSync("git ls-files --cached --others --exclude-standard", { encoding: "utf8" })
    .split("\n")
    .filter((file) => file && existsSync(file));
}

const read = (file: string) => readFileSync(file, "utf8");

/** App source files (not tests). */
function sourceFiles(): string[] {
  return repoFiles().filter(
    (file) => file.startsWith("src/") && /\.(ts|tsx)$/.test(file) && !/\.test\.tsx?$/.test(file),
  );
}

// Patterns are split into pieces so this file never matches itself.
const SECRET_PATTERNS = [
  new RegExp("sb_" + "secret_" + "[A-Za-z0-9_-]{20,}"), // new Supabase secret key
  new RegExp("eyJhbGciOi" + "[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{20,}"), // legacy JWT key
];

describe("secrets guard", () => {
  it("has no .env file that git tracks or would commit", () => {
    const envFiles = repoFiles().filter((file) => /(^|\/)\.env(\..*)?$/.test(file));
    expect(envFiles).toEqual([]);
  });

  it("has no real-looking Supabase key in any file git tracks or would commit", () => {
    const leaks = repoFiles().filter((file) => SECRET_PATTERNS.some((p) => p.test(read(file))));
    expect(leaks).toEqual([]);
  });

  it("ignores .env* files in .gitignore", () => {
    const lines = read(".gitignore").split("\n").map((line) => line.trim());
    expect(lines).toContain(".env*");
  });

  it("never imports database code into a client component", () => {
    const clientFiles = sourceFiles().filter((file) => /^\s*["']use client["']/.test(read(file)));
    expect(clientFiles.length).toBeGreaterThan(0);
    const dbImport = /from\s+["'](@supabase\/supabase-js|[^"']*\/(db|supabase))["']/;
    const offenders = clientFiles.filter((file) => dbImport.test(read(file)));
    expect(offenders).toEqual([]);
  });

  it("reads SUPABASE_SECRET_KEY only in server-only files", () => {
    const readers = sourceFiles().filter((file) => read(file).includes("SUPABASE_SECRET_KEY"));
    expect(readers.length).toBeGreaterThan(0);
    const unguarded = readers.filter((file) => !/import\s+["']server-only["']/.test(read(file)));
    expect(unguarded).toEqual([]);
  });
});
