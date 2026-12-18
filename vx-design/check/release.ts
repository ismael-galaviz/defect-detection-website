// Release of the design system (spec 024 US5, hub ADR 006). Another Veritx repo holds a copy of the files below in a folder of its own
// (for example `vx-design/`), together with MANIFEST.json and VERSION. Run from the copy:  node check/release.ts verify
// In the source repo, after a change:  node check/release.ts manifest   (rewrites MANIFEST.json; bump VERSION and CHANGELOG.md first)
// Written to run directly under Node (type stripping): no enums, no parameter properties, explicit .ts imports.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The files a copy holds, relative to the design system's folder. */
export const FILES: string[] = [
  "src/tokens.css",
  "src/base.css",
  "src/patterns.css",
  "src/components.tsx",
  "src/status.ts",
  "src/format.ts",
  "src/glossary.ts",
  "src/contrast.ts",
  "src/tokensParser.ts",
  "src/vite-env.d.ts",
  "check/check.ts",
  "check/cli.ts",
  "check/release.ts",
];

export interface Manifest {
  version: string;
  files: Record<string, string>;
}

const sha256 = (path: string): string => createHash("sha256").update(readFileSync(path)).digest("hex");

export function computeManifest(root: string, version: string): Manifest {
  const files: Record<string, string> = {};
  for (const f of FILES) files[f] = sha256(join(root, f));
  return { version, files };
}

export interface Verdict {
  ok: boolean;
  version: string;
  problems: string[];
}

/** Compares a copy with the manifest it carries: any file edited by hand, or missing, is named. */
export function verifyCopy(dir: string): Verdict {
  const path = join(dir, "MANIFEST.json");
  if (!existsSync(path)) return { ok: false, version: "", problems: ["MANIFEST.json is missing: this is not a copy of a release"] };
  const manifest = JSON.parse(readFileSync(path, "utf8")) as Manifest;
  const problems: string[] = [];
  for (const [file, hash] of Object.entries(manifest.files)) {
    const full = join(dir, file);
    if (!existsSync(full)) problems.push(`${file} is missing`);
    else if (sha256(full) !== hash) problems.push(`${file} differs from version ${manifest.version}`);
  }
  return { ok: problems.length === 0, version: manifest.version, problems };
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
  const [command, dirArg] = process.argv.slice(2);
  if (command === "manifest") {
    const version = readFileSync(join(root, "VERSION"), "utf8").trim();
    writeFileSync(join(root, "MANIFEST.json"), JSON.stringify(computeManifest(root, version), null, 2) + "\n");
    console.log(`MANIFEST.json written for version ${version}`);
  } else if (command === "verify") {
    const verdict = verifyCopy(resolve(dirArg ?? root));
    for (const p of verdict.problems) console.log(p);
    console.log(verdict.ok ? `design system copy ok (version ${verdict.version})` : "design system copy does not match its release: re-copy it from the tagged version, never edit it by hand");
    process.exit(verdict.ok ? 0 : 1);
  } else {
    console.log("usage: node check/release.ts manifest | verify [folder]");
    process.exit(2);
  }
}
