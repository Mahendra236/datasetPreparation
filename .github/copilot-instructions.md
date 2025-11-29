<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Copilot instructions for this Typescript learning workspace

Purpose: help AI coding agents make useful, minimal, and correct edits in this small Typescript examples repository.

- **Project shape (big picture):** This is a learning/examples repo. All source is under `Typescript/` (see `tsconfig.json`) and organized into numbered lesson folders (e.g. `1.variables`, `6.functions`, `day1`, `day3`). Files are small, self-contained examples — there is no server, packaging, or multi-service architecture.

- **Key files to read first:**
  - `tsconfig.json` — compiler settings: `rootDir: ./Typescript`, `outDir: ./dist`, `module: commonjs`, `target: ES2018`, `strict: true`.
  - Representative examples: `Typescript/6.functions/NamedFumnctions.ts`, `Typescript/5.loops/forLoop.ts`, `Typescript/day1/1stdemo.ts`.

- **What agents should assume:**
  - No `package.json` or test harness exists in the repository root. Changes that add dependencies or scripts must also add/update `package.json` and include installation instructions.
  - Files are instructional. Prefer minimal, local changes to a file rather than broad refactors or renames unless the user explicitly asks.
  - The repo includes typos in filenames (example: `NamedFumnctions.ts`, `whileLopp.ts`). Do not rename files without confirming with the user; refer to exact existing paths when editing.

- **Build / typecheck / run (commands):** (shown for PowerShell)

```powershell
# Type-check and compile to JS
npx tsc -p .\tsconfig.json

# Run a compiled example (adjust path to the file you compiled)
node .\dist\Typescript\day1\1stdemo.js

# If you prefer to run TypeScript directly (may require installing ts-node locally):
npx ts-node .\Typescript\6.functions\NamedFumnctions.ts
```

- **Common editing patterns to follow:**
  - Keep examples self-contained. If adding helper functions, place them in the same folder unless asked to create a shared utility.
  - Preserve comment-style explanatory notes in files (these are learning artifacts).
  - When adding new lesson files, follow the existing naming and folder numbering (e.g., add to `6.functions/` not root).

- **TypeScript-specific guidance:**
  - Honor `tsconfig.json` options (`strict: true`) — prefer explicit types where appropriate.
  - Use CommonJS-compatible exports/imports (the project uses `module: commonjs`) unless the user asks to modernize module settings.

- **When tests/builds are failing:**
  - First run `npx tsc -p .\tsconfig.json` to surface type errors.
  - If the user reports runtime failures, compile then run the specific `dist` JS file with `node` and include the stack trace in the PR or message.

- **When adding dependencies or scripts:**
  - Add/update a `package.json` at the repo root and include exact `npm`/`pnpm` install steps in the commit message and PR description.
  - Do not assume a package manager; prefer `npm` in instructions unless the project already contains other lockfiles.

- **Merge / update rules for existing AI guidance files:**
  - If `.github/copilot-instructions.md` already exists, merge by preserving any project-specific notes and only add missing, discoverable facts.

- **Examples of acceptable edits:**
  - Fixing a type annotation in `Typescript/6.functions/NamedFumnctions.ts` to satisfy `tsc`.
  - Adding a small helper file inside a lesson folder and updating its imports locally.

- **Examples of edits to avoid without explicit user permission:**
  - Renaming many files to correct typos across the repo.
  - Introducing a build system or test framework without discussing `package.json` changes.

If anything here is unclear or you want the instructions to be stricter/looser, tell me which sections to change and I will iterate.
