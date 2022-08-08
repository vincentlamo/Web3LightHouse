# Architecture Notes

Lighthouse Ledger is intentionally layered so that the CLI remains just a thin coordinator, while the real work happens inside service modules and documentation artifacts.

- `src/services/logging.ts` merges live signals with the board of notes so the builder can quickly review both data and the associated story.
- `scripts` (future) will own config migrations, reminders, and export chores without forcing the CLI to grow bloated.
- `docs/` keeps the rationale around each module, letting a solo maintainer recall why a particular check exists.
