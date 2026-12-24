# Showcase category policy

Every new .xtcr program must live in exactly one topic folder. Do not add application source files to the repository root or the retired examples/ folder.

## Routing rules

| Topic | Directory | Primary purpose |
| --- | --- | --- |
| Games | games/ | Interactive arcade games |
| Entertainment | entertainment/ | Vocabulary, wordplay, proverbs, memory, and reasoning games |
| Calculators | calculators/ | Arithmetic, finance, dates, and unit conversion |
| Productivity | productivity/ | Notes, tasks, habits, planning, and time management |
| Time | time-tools/ | Clocks, dates, durations, calendars, time zones, and scheduling |
| Text | text-tools/ | Text editing, cleanup, comparison, and transformation |
| Images | image-tools/ | Image editing, image conversion, and color workflows |
| Media | media-tools/ | Audio, video, GIF, and playback |
| Files | file-tools/ | File metadata, processing, conversion, and organization |
| Developer | developer-tools/ | Code, JSON, CSV, URL, and regex utilities |
| Accessibility | accessibility-tools/ | Accessibility inspection and auditing |
| Browser | browser-tools/ | Browser start pages and navigation helpers |
| Security | security-tools/ | Password and local security utilities |
| Puzzles | puzzles/ | Word, emoji, and logic puzzles outside the main arcade |

## Required update steps

1. Inspect the existing category README files and source files before creating a new project.
2. Check for duplicate or substantially overlapping functionality. Extend an existing tool instead of adding a near-duplicate.
3. Choose the folder based on the program's primary job, not its implementation language.
4. Add the source file to that folder and update that folder's README.md.
5. Add or update automated tests so the new source is analyzed and compiled.
6. Update the root README.md category index when adding a new category.
7. Keep all source files out of the repository root. Never restore the old flat examples/ layout.

## Current collections

- games/ contains 20 standalone games.
- time-tools/ contains 50 standalone time and date utilities.
- file-tools/ contains 20 new file utilities plus two earlier local file applications.
- image-tools/ contains JPG-to-PNG and PNG-to-JPG converters.
- developer-tools/ contains 56 standalone coding and developer utilities.

A folder's README is its local catalogue. The root README is the directory map. Automated tests are the compilation gate.
