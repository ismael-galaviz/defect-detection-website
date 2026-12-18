// Design conformance check of the website (spec 001, hub ADR 006). Runs the vendored design system's check on this repo's
// `src/` and reads the exceptions from `docs/design/exceptions.md`. Run: npm run check (Node 22.18+ runs .ts directly).
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkView, formatFinding, parseExceptions } from "../vx-design/check/check.ts";

const root = resolve(import.meta.dirname, "..");
const register = resolve(root, "docs/design/exceptions.md");
const exceptions = existsSync(register) ? parseExceptions(readFileSync(register, "utf8")) : [];

const { failures, excepted } = checkView(root, { view: "defect-detection-website", today: new Date(), exceptions });
for (const f of failures) console.log(formatFinding(f));
if (excepted.length > 0) console.log(`\nExcepted (docs/design/exceptions.md): ${excepted.length}`);
console.log(failures.length === 0 ? "\nconformance check: ok" : `\nconformance check: ${failures.length} finding(s)`);
process.exit(failures.length === 0 ? 0 : 1);
