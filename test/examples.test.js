import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { analyze, compileWeb } from "@axt/core";

const categories = ["calculators","productivity","text-tools","image-tools","media-tools","developer-tools","file-tools","accessibility-tools","browser-tools","security-tools","puzzles","entertainment","time-tools","games","core-language-tools"];
async function collect(directory, category, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const next = relative ? relative + "/" + entry.name : entry.name;
    const full = new URL("../" + category + "/" + next, import.meta.url);
    if (entry.isDirectory()) found.push(...await collect(full, category, next));
    else if (entry.isFile() && entry.name.endsWith(".xtcr")) found.push({ category, name: next });
  }
  return found;
}
const examples = (await Promise.all(categories.map(category =>
  collect(new URL("../" + category + "/", import.meta.url), category)
))).flat();

test("all categorized showcase apps are discovered", () => {
  assert.ok(examples.length >= 400, "Expected the complete categorized showcase catalogue");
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
