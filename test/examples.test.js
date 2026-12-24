import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { analyze, compileWeb } from "@axt/core";

const examples = [
  "calculator",
  "expense-tracker",
  "knowledge-quiz",
  "task-board",
  "accessibility-auditor",
  "contrast-checker",
  "json-workbench",
  "password-strength-checker",
  "image-compressor",
  "invoice-builder",
  "quick-notes",
  "stopwatch",
  "pomodoro-focus",
  "shopping-list",
  "browser-startpage",
  "number-to-words-fa",
  "words-to-number-fa",
  "blog-notebook",
  "music-player",
  "hijri-gregorian-converter",
  "discount-calculator",
  "profit-calculator",
  "file-opener",
  "file-editor",
  "code-editor",
  "voice-recorder",
  "digital-clock",
  "countdown-timer",
  "unit-converter",
  "text-case-converter",
  "word-counter",
  "habit-tracker",
  "password-generator",
  "color-converter",
  "age-calculator",
  "random-picker",
  "monthly-calendar",
  "alarm-clock",
  "emoji-combiner",
  "gif-maker",
  "image-theme-changer",
  "emoji-guess",
  "color-picker",
  "photo-editor",
  "audio-editor",
  "video-editor",
  "markdown-preview",
  "csv-viewer",
  "base64-tool",
  "url-tool",
  "regex-tester",
  "text-diff",
  "gradient-maker",
  "typing-speed-test"
];

for (const name of examples) {
  test(name + " is valid CORE and compiles to a web document", async () => {
    const source = await readFile(new URL("../examples/" + name + ".xtcr", import.meta.url), "utf8");
    const result = analyze(source);
    assert.equal(result.valid, true, JSON.stringify(result.diagnostics));
    const compiled = compileWeb(source);
    assert.equal(typeof compiled.document, "string");
    assert.match(compiled.document, /<html[\s>]/i);
    assert.match(compiled.document, /<script[\s>]/i);
  });
}
