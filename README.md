<div align="center">

# AXT CORE Showcase

**Real applications and practical demonstrations built with AXT CORE (.xtcr).**

[Language repository](https://github.com/ebidarya630-bit/core) · [TextMate grammar](https://github.com/ebidarya630-bit/axt-core-grammar)

</div>

The official public showcase for **AXT CORE**, a tag-based language for web documents, interfaces, interactive experiences, and mixed-language projects.

## Projects

| Project | Demonstrates | Source |
| --- | --- | --- |
| Everyday Calculator | DOM interaction, validation, keyboard support | [calculator.xtcr](examples/calculator.xtcr) |
| Expense Tracker | Forms, records, totals, local storage | [expense-tracker.xtcr](examples/expense-tracker.xtcr) |
| Knowledge Quiz | Question flow, scoring, feedback | [knowledge-quiz.xtcr](examples/knowledge-quiz.xtcr) |
| Personal Task Board | Task creation, completion, filters, persistence | [task-board.xtcr](examples/task-board.xtcr) |
| Accessibility Quick Audit | Local HTML checks for common accessibility issues | [accessibility-auditor.xtcr](examples/accessibility-auditor.xtcr) |
| WCAG Contrast Checker | Calculates text/background contrast and WCAG thresholds | [contrast-checker.xtcr](examples/contrast-checker.xtcr) |
| JSON Workbench | Validates, formats, minifies, and copies JSON locally | [json-workbench.xtcr](examples/json-workbench.xtcr) |
| Password Strength Checker | Local password-strength heuristics with privacy warnings | [password-strength-checker.xtcr](examples/password-strength-checker.xtcr) |
| Image Compressor | Converts and compresses images locally to WebP or JPEG | [image-compressor.xtcr](examples/image-compressor.xtcr) |
| Invoice Builder | Creates printable itemized invoices with tax totals | [invoice-builder.xtcr](examples/invoice-builder.xtcr) |
| Quick Notes | Creates, saves, lists, and deletes private local notes | [quick-notes.xtcr](examples/quick-notes.xtcr) |
| Stopwatch | Start, pause, resume, lap, and reset timing | [stopwatch.xtcr](examples/stopwatch.xtcr) |
| Pomodoro Focus | Configurable focus and break countdown sessions | [pomodoro-focus.xtcr](examples/pomodoro-focus.xtcr) |
| Shopping List | Adds items, checks purchases, and clears completed items | [shopping-list.xtcr](examples/shopping-list.xtcr) |
| Web Launcher | Opens validated HTTP(S) addresses in a new browser tab; not a full browser | [browser-startpage.xtcr](examples/browser-startpage.xtcr) |
| Number to Words (Persian) | Converts integers to Persian words | [number-to-words-fa.xtcr](examples/number-to-words-fa.xtcr) |
| Words to Number (Persian) | Parses common Persian number words into integers | [words-to-number-fa.xtcr](examples/words-to-number-fa.xtcr) |
| Blog Notebook | Writes, publishes, and deletes local blog drafts | [blog-notebook.xtcr](examples/blog-notebook.xtcr) |
| Music Player | Plays audio files selected locally on the device | [music-player.xtcr](examples/music-player.xtcr) |
| Hijri ⇄ Gregorian Converter | Converts dates using browser Islamic calendar support; results may vary by locale | [hijri-gregorian-converter.xtcr](examples/hijri-gregorian-converter.xtcr) |
| Discount Calculator | Calculates discount amount and final price | [discount-calculator.xtcr](examples/discount-calculator.xtcr) |
| Profit Calculator | Calculates profit/loss, margin, and markup | [profit-calculator.xtcr](examples/profit-calculator.xtcr) |

## Run an example

Install the CORE package in your JavaScript application:

```sh
npm install git+https://github.com/ebidarya630-bit/core.git
```

Fetch a source file and render it in the browser:

```js
import { renderWeb } from "@axt/core";

const response = await fetch("/examples/calculator.xtcr");
const source = await response.text();

renderWeb(source, { target: document.querySelector("#app") });
```

The current browser bridge executes embedded HTML, CSS, and JavaScript blocks in a sandboxed iframe. Other embedded languages may be preserved as source but are not automatically executed by this web bridge. See the [runtime documentation](https://github.com/ebidarya630-bit/core#browser-web-runtime-0210).

## Contributing

Original, useful projects are welcome. Read [Contributing Examples](docs/contributing-examples.md) before submitting. Contributions should identify their author and license, explain what they demonstrate, and include meaningful source rather than duplicated or mechanically generated files.

## GitHub Linguist status

This showcase demonstrates CORE syntax and gives developers projects to try. **It does not, by itself, satisfy GitHub Linguist's independent-usage threshold.** Linguist evaluates indexed public usage across independent repositories and users. We will not manufacture counts.

See the official [Linguist contribution requirements](https://github.com/github-linguist/linguist/blob/main/AGENTS.md) and the [CORE readiness notes](https://github.com/ebidarya630-bit/core/blob/main/docs/github-linguist-readiness.md).

## License

Unless a file says otherwise, examples and documentation are provided under the MIT License. See [LICENSE](LICENSE).
