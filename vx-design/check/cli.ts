// Usage: node ../design-system/check/cli.ts [view-folder]   (default: the current folder)
// Prints one line per finding; exits 1 when a failure remains, 0 otherwise.
import { existsSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { checkView, formatFinding, parseExceptions } from "./check.ts";

const root = resolve(process.argv[2] ?? process.cwd());
const register = new URL("../../../docs/design/exceptions.md", import.meta.url);
const exceptions = existsSync(register) ? parseExceptions(readFileSync(register, "utf8")) : [];

const { failures, excepted } = checkView(root, { view: basename(root), today: new Date(), exceptions });

for (const f of failures) console.log(formatFinding(f));
if (excepted.length > 0) {
  console.log(`\nExcepted (docs/design/exceptions.md): ${excepted.length}`);
  for (const f of excepted) console.log(`  ${formatFinding(f)}`);
}
console.log(failures.length === 0 ? `\nconformance check: ok (${basename(root)})` : `\nconformance check: ${failures.length} finding(s) in ${basename(root)}`);
process.exit(failures.length === 0 ? 0 : 1);
