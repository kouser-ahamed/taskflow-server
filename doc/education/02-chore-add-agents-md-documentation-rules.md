# Commit: `chore: add AGENTS.md documentation rules`

## Part 1: English Version

This document explains the purpose of adding `AGENTS.md` to the project root and breaks down every rule defined in it.

---

### Summary of Changes

1. **`AGENTS.md`**: Establishes mandatory rules for every AI agent working on the repository, including pre-commit educational documentation, dependency-ordered file listings, line-by-line code explanations, and verification/commit guidelines.

---

### 1. `AGENTS.md` — Project Agent Rules

#### File Purpose

To ensure that every commit automatically includes structured educational notes in `doc/education/` explaining both the file architecture and every line of code, `AGENTS.md` codifies these rules permanently in the project root.

#### Full Content

```markdown
# Project Agent Rules (`AGENTS.md`)

This file defines mandatory rules for this project. Every AI agent or assistant must follow these rules when working on code and creating commits.

---

## 1. Mandatory Educational Documentation Before Every Commit

Before running any `git commit`, you **must** create a Markdown (`.md`) documentation file inside `doc/education/` named after that commit and include it in the same commit.

### File Location & Naming

- **Folder:** `doc/education/`
- **Filename:** Use the slugified commit message.  
  Example: If the commit message is `feat: add user authentication`, the filename must be:  
  `doc/education/feat-add-user-authentication.md`
- **Reference Format:** See [`doc/education/feat-setup-express-app-server-env-and-gitignore.md`](doc/education/feat-setup-express-app-server-env-and-gitignore.md)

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

Write the educational documentation in **clear, easy-to-understand Bengali** (keeping technical terms in English) so that **both the file's purpose and every part of its code** are thoroughly explained:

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
```

#### Line-by-Line Explanation

- **Lines 1–3 (`# Project Agent Rules`)**: Title and declaration that all rules in this file are mandatory for every AI agent working in the repository.
- **Lines 7–16 (`1. Mandatory Educational Documentation Before Every Commit`)**:
  - **Lines 9–10**: Requires creating an educational `.md` file in `doc/education/` before any `git commit` and including it in the same commit.
  - **Lines 12–16**: Defines the folder path (`doc/education/`), filename convention (slugified commit message), and links to the reference document.
- **Lines 20–30 (`2. File Ordering (Dependency Order)`)**:
  - Enforces ordering files from independent/foundational modules (`env.ts`, `db.ts`) → types/schemas → utils/middlewares → services/controllers/routes → `src/app.ts` → `src/server.ts` → project config files (`.gitignore`, `package.json`), making data flow easy to follow.
- **Lines 34–45 (`3. File & Code Explanation Format`)**:
  - Specifies the structure for each file section: file purpose, full code block, and a complete line-by-line explanation covering every import, package, function, option, middleware, route, and TypeScript type without skipping logic.
- **Lines 49–54 (`4. Commit & Verification Rules`)**:
  - **Line 51**: Run `bunx tsc --noEmit` before committing.
  - **Line 52**: Stage the `doc/education/<commit-slug>.md` file with `git add` in the same commit.
  - **Line 53**: Keep the commit message aligned with the doc filename/slug.
  - **Line 54**: Always commit as the configured git user (`Kouser Ahamed`).

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে প্রজেক্টের root ডিরেক্টরিতে যোগ করা `AGENTS.md` ফাইলটির উদ্দেশ্য এবং এর প্রতিটি অংশের নিয়মগুলো বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`AGENTS.md`**: প্রজেক্টে কাজ করা প্রতিটি AI agent-এর জন্য বাধ্যতামূলক pre-commit educational documentation, dependency-order ফাইল সাজানো, লাইন-বাই-লাইন কোড ব্যাখ্যা এবং verification/commit নিয়মাবলি নির্ধারণ করা হয়েছে।

---

### ১. `AGENTS.md` — Project Agent Rules

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

প্রজেক্টে নতুন কোনো ফিচার বা পরিবর্তন commit করার সময় যেন স্বয়ংক্রিয়ভাবে `doc/education/` ফোল্ডারে শিক্ষামূলক নোট তৈরি হয় এবং প্রতিটি কোডের লাইন সহজ বাংলায় ব্যাখ্যা করা থাকে—সেই মানদণ্ড (standard) স্থায়ীভাবে সেট করার জন্য `AGENTS.md` তৈরি করা হয়েছে।

#### সম্পূর্ণ কনটেন্ট

```markdown
# Project Agent Rules (`AGENTS.md`)

This file defines mandatory rules for this project. Every AI agent or assistant must follow these rules when working on code and creating commits.

---

## 1. Mandatory Educational Documentation Before Every Commit

Before running any `git commit`, you **must** create a Markdown (`.md`) documentation file inside `doc/education/` named after that commit and include it in the same commit.

### File Location & Naming

- **Folder:** `doc/education/`
- **Filename:** Use the slugified commit message.  
  Example: If the commit message is `feat: add user authentication`, the filename must be:  
  `doc/education/feat-add-user-authentication.md`
- **Reference Format:** See [`doc/education/feat-setup-express-app-server-env-and-gitignore.md`](doc/education/feat-setup-express-app-server-env-and-gitignore.md)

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

Write the educational documentation in **clear, easy-to-understand Bengali** (keeping technical terms in English) so that **both the file's purpose and every part of its code** are thoroughly explained:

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
```

#### অংশ-ভিত্তিক ও লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 1–3 (`# Project Agent Rules`)**: ফাইলের শিরোনাম এবং মূল ঘোষণা—এই নিয়মগুলো প্রজেক্টে কাজ করা সব AI agent-এর জন্য বাধ্যতামূলক।
- **Lines 7–16 (`1. Mandatory Educational Documentation Before Every Commit`)**:
  - **Lines 9–10**: যেকোনো `git commit` চালানোর আগে `doc/education/` ফোল্ডারে `.md` ডকুমেন্টেশন তৈরি করে একই commit-এ যোগ করার নির্দেশ।
  - **Lines 12–16**: ফাইলের লোকেশন (`doc/education/`) ও নামকরণের নিয়ম (commit message-কে slugify করে নাম দেওয়া, যেমন `feat-add-user-authentication.md`) এবং রেফারেন্স হিসেবে প্রথম educational doc-টির লিংক।
- **Lines 20–30 (`2. File Ordering (Dependency Order)`)**:
  - ডকুমেন্টে ফাইলগুলোকে এলোমেলো না লিখে dependency-র ক্রম অনুযায়ী সাজানোর নিয়ম—প্রথমে স্বাধীন/ভিত্তিমূলক ফাইল (`env.ts`, `db.ts`), এরপর types/schemas, তারপর utils/middlewares, এরপর services/controllers/routes, তারপর `src/app.ts`, তারপর `src/server.ts`, এবং সবশেষে `.gitignore` বা `package.json`-এর মতো meta ফাইল। এতে নতুন কেউ পড়লে প্রজেক্টের data flow ও dependency বুঝতে পারে।
- **Lines 34–45 (`3. File & Code Explanation Format`)**:
  - **Line 36**: ডকুমেন্টটি সহজ বাংলায় (technical শব্দ ইংরেজিতে রেখে) লেখার নির্দেশ।
  - **Lines 38–45**: প্রতিটি ফাইলের জন্য শুধু উচ্চপর্যায়ের বর্ণনা নয়, বরং ফাইলের উদ্দেশ্য, সম্পূর্ণ কোড ব্লক এবং কোডের **প্রতিটি লাইন/ব্লক** (`Line X` / `Lines X–Y`) কেন ও কী কাজের জন্য লেখা হয়েছে (প্রতিটি import, package, function, option, middleware, route ও TypeScript type-সহ) তা না বাদ দিয়ে ব্যাখ্যা করার নিয়ম।
- **Lines 49–54 (`4. Commit & Verification Rules`)**:
  - **Line 51**: commit-এর আগে `bunx tsc --noEmit` চালিয়ে TypeScript error না থাকার বিষয়টি নিশ্চিত করা।
  - **Line 52**: তৈরি করা `doc/education/<commit-slug>.md` ফাইল `git add` করে একই commit-এ রাখা।
  - **Line 53**: commit message ও `doc/education/` ফাইলের নাম/slug-এর মধ্যে সামঞ্জস্য রাখা।
  - **Line 54**: commit author হিসেবে সবসময় `Kouser Ahamed` ব্যবহার করা।
