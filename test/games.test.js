import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { analyze, compileWeb } from "@axt/core";

const gameFiles = (await readdir(new URL("../games/", import.meta.url)))
  .filter((name) => name.endsWith(".xtcr"))
  .sort();

test("arcade contains exactly 20 standalone CORE games", () => {
  assert.equal(gameFiles.length, 20, gameFiles.join(", "));
});

for (const filename of gameFiles) {
  test("game " + filename + " is valid CORE and compiles", async () => {
    const source = await readFile(new URL("../games/" + filename, import.meta.url), "utf8");
    const result = analyze(source);
    assert.equal(result.valid, true, JSON.stringify(result.diagnostics));
    const compiled = compileWeb(source);
    assert.equal(typeof compiled.document, "string");
    assert.match(compiled.document, /<html[\s>]/i);
    assert.match(compiled.document, /<script[\s>]/i);
  });
}
