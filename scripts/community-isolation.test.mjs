import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import { assertCommunityDatabase } from "./community-local-config.mjs";

test("community DB accepts only its dedicated loopback database", () => {
  const local = "postgresql://forged_community:local@127.0.0.1:55437/forged_community";
  assert.equal(assertCommunityDatabase(local), local);
  for (const invalid of [
    undefined, local.replace("127.0.0.1", "db.example.invalid"),
    local.replace("55437", "55432"), local.replace("/forged_community", "/postgres"),
    local + "?host=db.example.invalid", local.replace("forged_community:","postgres:"),
  ]) assert.throws(() => assertCommunityDatabase(invalid));
});
test("there is no cloud publisher and the community runtime has two starters", async () => {
  const packageJson = JSON.parse(await readFile("package.json", "utf8"));
  assert.ok(packageJson.private);
  assert.ok(!packageJson.dependencies.gsap);
  assert.ok(packageJson.scripts.start.includes("--hostname 127.0.0.1"));
  const decks = await readFile("src/game/community-decks.ts", "utf8");
  assert.match(decks, /\["ember_aggro", "tide_control"\]/);
  for (const path of ["deploy", ".github/workflows"]) {
    await assert.rejects(readdir(path), { code: "ENOENT" });
  }
});
