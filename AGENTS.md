# Project Agent Rules (`AGENTS.md`)

This file defines mandatory rules for this project. Every AI agent or assistant must follow these rules when working on code and creating commits.

---

## 1. Mandatory Educational Documentation Before Every Commit

Before running any `git commit`, you **must** create a Markdown (`.md`) documentation file inside `doc/education/` named after that commit and include it in the same commit.

### File Location & Naming

- **Folder:** `doc/education/`
- **Filename:** Prefix with a zero-padded sequential serial number (`01-`, `02-`, `03-`, ...) followed by the slugified commit message. Check existing files in `doc/education/` and use the next serial number in order.  
  Example: If the last file is `05-...` and the commit message is `feat: add user authentication`, the filename must be:  
  `doc/education/06-feat-add-user-authentication.md`
- **Reference Format:** See [`doc/education/01-feat-setup-express-app-server-env-and-gitignore.md`](doc/education/01-feat-setup-express-app-server-env-and-gitignore.md)

---

## 2. File Ordering (Dependency Order)

Do not list files randomly. Always order files in **dependency order** (from foundational/independent files to dependent files):

1. **Environment / Config / Constants** (e.g., `src/config/env.ts`, `src/config/db.ts`)
2. **Types / Interfaces / Schemas / Validation** (e.g., `*.types.ts`, `*.schema.ts`, `*.validation.ts`)
3. **Utilities / Helpers / Middlewares** (e.g., `src/utils/...`, `src/middlewares/...`)
4. **Services / Controllers / Routes** (e.g., `*.service.ts` → `*.controller.ts` → `*.route.ts`)
5. **App Setup** (`src/app.ts`)
6. **Server Entry Point** (`src/server.ts`)
7. **Project Config / Meta Files** (e.g., `.gitignore`, `package.json`, `tsconfig.json`)

---

## 3. File & Code Explanation Format

Write the educational documentation in **two complete sections inside the same file — English Version first, followed by the Bengali Version** (keeping technical terms in English). Both versions must be equally thorough and accurate so **both the file's purpose and every part of its code** are explained:

1. **Part 1 — English Version** (first in the file)
2. **Part 2 — Bengali Version (`বাংলা ভার্সন`)** (immediately after the English version, separated by `---`)

Each language version must include:

1. **Commit Title & Summary:** A concise list of what was added or updated in this commit.
2. **Separate Section for Each File (File + Code Explanation):**
   - **File Purpose (Why this file exists):** Explain why this file was created or updated and its role in the overall architecture.
   - **Full Code Block:** Include the complete code added or modified in the commit.
   - **Line-by-Line Code Explanation (Every Line/Block):**
     - Do not only explain the file at a high level—explain **all the code inside the file** line by line (`Line X` or `Lines X–Y`) without skipping any logic.
     - For every line or block, explain **what the code does** and **why it is written that way**.
     - Clearly explain the purpose of every import, package, function, option, middleware, route, and TypeScript type used in the code.

---

## 4. Commit & Verification Rules

- Run `bunx tsc --noEmit` before committing to ensure there are no TypeScript errors.
- Stage the generated `doc/education/<commit-slug>.md` file with `git add` and include it in the same commit.
- Ensure the commit message is clear and matches the title/slug of the `doc/education/` file.
- Always use the project's configured git user (`Kouser Ahamed`) as the commit author.

---

## 5. Keep `README.md` Package Install Commands Updated

- Whenever any new package is installed or removed (in `package.json`), immediately update [`README.md`](README.md) with the corresponding install command:
  - Add runtime dependencies (`dependencies`) to the `bun add ...` command under **Step ২ (Main Dependencies Install করা)**.
  - Add development dependencies (`devDependencies`) to the `bun add -d ...` command under **Step ৩ (TypeScript এবং Dev Dependencies Install করা)**.
- Keep the commands accurate so anyone setting up the project from scratch can copy and run them to install all required packages.
