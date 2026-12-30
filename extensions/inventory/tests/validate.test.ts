import { strict as assert } from "node:assert";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { after, test } from "node:test";

const root = resolve(import.meta.dirname, "../../..");
const fixture = mkdtempSync(join(tmpdir(), "pi-setup-inventory-"));
for (const path of [
  "AGENTS.md",
  "README.md",
  "LICENSE",
  "package.json",
  "settings.example.json",
  "scripts",
  "skills",
  "extensions",
  "prompts",
]) {
  cpSync(join(root, path), join(fixture, path), { recursive: true });
}
after(() => rmSync(fixture, { recursive: true, force: true }));

const run = () =>
  spawnSync(process.execPath, ["--experimental-strip-types", join(fixture, "scripts/validate.ts")], {
    encoding: "utf8",
  });

test("validates categorized skill names and missing skill files", () => {
  const valid = run();
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(valid.stdout, /12 skills, all names match directory/);

  const skill = join(fixture, "skills/engineering/service-first-architecture/SKILL.md");
  writeFileSync(skill, "---\nname: wrong-name\n---\n");
  const mismatch = run();
  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stderr, /MISMATCH skills\/engineering\/service-first-architecture\/SKILL.md/);

  rmSync(skill);
  const missing = run();
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /MISSING skill: skills\/engineering\/service-first-architecture\/SKILL.md/);
});
