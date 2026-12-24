import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { analyze, compileWeb } from "@axt/core";

const categories = ["calculators","productivity","text-tools","image-tools","media-tools","developer-tools","file-tools","accessibility-tools","browser-tools","security-tools","puzzles","entertainment","time-tools"];
const examples = (await Promise.all(categories.map(async (category) =>
  (await readdir(new URL("../" + category + "/", import.meta.url)))
    .filter((name) => name.endsWith(".xtcr"))
    .map((name) => ({ category, name }))
))).flat();

test("all categorized showcase apps are discovered", () => {
  assert.ok(examples.length >= 120, "Expected the existing apps plus the new file and image tools");
});

for (const { category, name } of examples) {
  test(category + "/" + name + " is valid CORE and compiles", async () => {
    const source = await readFile(new URL("../" + category + "/" + name, import.meta.url), "utf8");
    const result = analyze(source);
    assert.equal(result.valid, true, JSON.stringify(result.diagnostics));
    const compiled = compileWeb(source);
    assert.equal(typeof compiled.document, "string");
    assert.match(compiled.document, /<html[\s>]/i);
    assert.match(compiled.document, /<script[\s>]/i);
  });
}
