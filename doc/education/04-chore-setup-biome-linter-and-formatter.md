# Commit: `chore: setup biome linter and formatter`

## Part 1: English Version

This document explains the setup of **Biome** (linter and formatter), adding the `check` and `check:write` scripts in `package.json`, updating `README.md`, and the formatting changes applied across project files.

---

### Summary of Changes

1. **`biome.json`**: Created the `@biomejs/biome` configuration file (formatter, linter, VCS/Git integration, and import sorting).
2. **`src/config/env.ts`, `src/app.ts`, `src/server.ts` (Formatting)**: Formatted with tabs indentation and organized imports after running `bun run check:write`.
3. **`package.json`**: Added `"check"` and `"check:write"` scripts and the `@biomejs/biome` devDependency.
4. **`README.md`**: Added `@biomejs/biome` installation, `bunx biome init`, and `bun run check` / `bun run check:write` commands to the setup guide.
5. **`bun.lock`, `AGENTS.md`, `doc/education/*.md`**: Updated the lockfile for `@biomejs/biome` and formatted Markdown files.

---

### 1. `biome.json` — Biome Linter & Formatter Configuration

#### File Purpose

Ensures consistent code style (indentation, quotes, import order) across all TypeScript, JavaScript, and JSON files, and automatically catches common lint issues.

#### Full Code

```json
{
	"$schema": "https://biomejs.dev/schemas/2.6.12/schema.json",
	"vcs": {
		"enabled": true,
		"clientKind": "git",
		"useIgnoreFile": true
	},
	"files": {
		"ignoreUnknown": false
	},
	"formatter": {
		"enabled": true,
		"indentStyle": "tab"
	},
	"linter": {
		"enabled": true,
		"rules": {
			"preset": "recommended"
		}
	},
	"javascript": {
		"formatter": {
			"quoteStyle": "double"
		}
	},
	"assist": {
		"enabled": true,
		"actions": {
			"source": {
				"organizeImports": "on"
			}
		}
	}
}
```

#### Line-by-Line Explanation

- **Line 2 (`"$schema": ...`)**: Links to Biome v2.6.12's JSON schema for editor autocomplete and validation.
- **Lines 3–7 (`"vcs"`)**:
  - `"enabled": true`: Enables Version Control System integration.
  - `"clientKind": "git"`: Specifies Git as the VCS.
  - `"useIgnoreFile": true`: Automatically skips files/folders listed in `.gitignore` (such as `node_modules/` and `dist/`).
- **Lines 8–10 (`"files"`)**: `"ignoreUnknown": false`—default setting so unrecognized file formats are not silently ignored.
- **Lines 11–14 (`"formatter"`)**:
  - `"enabled": true`: Enables automatic code formatting.
  - `"indentStyle": "tab"`: Uses tabs instead of spaces for indentation.
- **Lines 15–20 (`"linter"`)**:
  - `"enabled": true`: Enables the linter.
  - `"rules": { "preset": "recommended" }`: Activates Biome's recommended lint rules.
- **Lines 21–25 (`"javascript"`)**: `"quoteStyle": "double"`—enforces double quotes (`"..."`) for strings in JS/TS files.
- **Lines 26–33 (`"assist"`)**: `"organizeImports": "on"`—automatically sorts and organizes `import` statements when `check:write` runs.

---

### 2. `src/config/env.ts`, `src/app.ts`, `src/server.ts` — Auto-Formatting

#### Why These Changed

Running `bun run check:write` converted 2-space indentation in these files to tabs according to `biome.json`'s `"indentStyle": "tab"` setting. No runtime logic or behavior changed.

---

### 3. `package.json` — Biome Dependency & Scripts

#### File Purpose

Adds `@biomejs/biome` as a devDependency and exposes convenient `bun run check` and `bun run check:write` scripts.

#### Modified Code

```json
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "tsx watch src/server.ts",
    "check": "biome check .",
    "check:write": "biome check --write ."
  },
```
```json
  "devDependencies": {
    "@biomejs/biome": "^2.6.12",
    ...
  }
```

#### Line-by-Line Explanation

- **`"check": "biome check ."`**: Checks formatting, linting, and import order across the project without modifying files.
- **`"check:write": "biome check --write ."`**: Checks and automatically writes formatting, safe lint fixes, and import sorting changes to files.
- **`"@biomejs/biome": "^2.6.12"`**: Installs the Biome CLI package in `devDependencies`.

---

### 4. `README.md` — Setup Guide Update

- **Step ৩**: Added `@biomejs/biome` to `bun add -d ...`.
- **Biome Initialize**: Added `bunx biome init`.
- **Step ৭**: Added `"check"` and `"check:write"` to the `"scripts"` snippet.
- **Step ৮**: Added `bun run check` and `bun run check:write` usage commands.

---

### 5. `bun.lock`, `AGENTS.md`, `doc/education/*.md`

- **`bun.lock`**: Updated by Bun to lock `@biomejs/biome` and its sub-dependencies.
- **`AGENTS.md` & `doc/education/*.md`**: Formatted Markdown whitespace via `bun run check:write`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে প্রজেক্টে **Biome** (linter ও formatter) সেটআপ, `package.json`-এ `check` ও `check:write` স্ক্রিপ্ট যোগ করা, `README.md` আপডেট এবং `biome check --write .` চালানোর ফলে প্রজেক্টের ফাইলগুলোতে কী কী পরিবর্তন হয়েছে তা বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`biome.json`**: `@biomejs/biome` কনফিগারেশন ফাইল তৈরি করা হয়েছে (formatter, linter, VCS/Git integration ও import sorting-সহ)।
2. **`src/config/env.ts`, `src/app.ts`, `src/server.ts` (Formatting)**: `bun run check:write` চালানোর ফলে Biome-এর ডিফল্ট নিয়মে (tabs indentation ও import organization) ফরম্যাট করা হয়েছে।
3. **`package.json`**: `"check"` ও `"check:write"` স্ক্রিপ্ট এবং `@biomejs/biome` devDependency যুক্ত হয়েছে।
4. **`README.md`**: নতুনদের সেটআপ গাইডে `@biomejs/biome` ইনস্টল, `bunx biome init` এবং `bun run check` / `bun run check:write` কমান্ড যোগ করা হয়েছে।
5. **`bun.lock` ও `AGENTS.md` / `doc/education/*.md`**: `@biomejs/biome`-এর dependency lockfile আপডেট এবং Markdown ফাইলগুলো ফরম্যাট করা হয়েছে।

---

### ১. `biome.json` — Biome Linter & Formatter Configuration

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

প্রজেক্টের সব TypeScript, JavaScript এবং JSON ফাইলে একই রকম কোড স্টাইল (indentation, quotes, import order) বজায় রাখা এবং সাধারণ কোড ভুল (lint errors) স্বয়ংক্রিয়ভাবে ধরার জন্য `biome.json` কনফিগারেশন ফাইল তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

```json
{
	"$schema": "https://biomejs.dev/schemas/2.6.12/schema.json",
	"vcs": {
		"enabled": true,
		"clientKind": "git",
		"useIgnoreFile": true
	},
	"files": {
		"ignoreUnknown": false
	},
	"formatter": {
		"enabled": true,
		"indentStyle": "tab"
	},
	"linter": {
		"enabled": true,
		"rules": {
			"preset": "recommended"
		}
	},
	"javascript": {
		"formatter": {
			"quoteStyle": "double"
		}
	},
	"assist": {
		"enabled": true,
		"actions": {
			"source": {
				"organizeImports": "on"
			}
		}
	}
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 2 (`"$schema": ...`)**: Biome v2.6.12-এর JSON schema লিংক, যার মাধ্যমে VS Code-এর মতো এডিটরে autocomplete ও validation সুবিধা পাওয়া যায়।
- **Lines 3–7 (`"vcs"`)**:
  - `"enabled": true`: Version Control System ইন্টিগ্রেশন চালু করে।
  - `"clientKind": "git"`: Git রিপোজিটরি হিসেবে চিহ্নিত করে।
  - `"useIgnoreFile": true`: `.gitignore`-এ থাকা ফাইল/ফোল্ডার (যেমন `node_modules/`, `dist/`) Biome স্বয়ংক্রিয়ভাবে স্কিপ করবে।
- **Lines 8–10 (`"files"`)**: `"ignoreUnknown": false`—অচেনা ফাইল ফরম্যাট থাকলে নীরবে উপেক্ষা না করার ডিফল্ট সেটিং।
- **Lines 11–14 (`"formatter"`)**:
  - `"enabled": true`: কোড অটো-ফরম্যাটিং চালু রাখে।
  - `"indentStyle": "tab"`: স্পেসের বদলে `tab` ব্যবহার করে কোড indent করে।
- **Lines 15–20 (`"linter"`)**:
  - `"enabled": true`: কোডের সমস্যা খোঁজার linter চালু করে।
  - `"rules": { "preset": "recommended" }`: Biome-এর প্রস্তাবিত (recommended) সেরা lint নিয়মগুলো সক্রিয় করে।
- **Lines 21–25 (`"javascript"`)**: `"quoteStyle": "double"`—JS/TS কোডে স্ট্রিংয়ের জন্য double quote (`"..."`) ব্যবহার করে।
- **Lines 26–33 (`"assist"`)**: `"organizeImports": "on"`—`check:write` চালালে ফাইলের উপরের `import` স্টেটমেন্টগুলো স্বয়ংক্রিয়ভাবে সুন্দর ক্রমে সাজিয়ে দেয়।

---

### ২. `src/config/env.ts`, `src/app.ts`, `src/server.ts` — Auto-Formatting

#### কেন এগুলো পরিবর্তিত হয়েছে?

`bun run check:write` চালানোর পর `biome.json`-এর `"indentStyle": "tab"` নিয়ম অনুযায়ী এই ফাইলগুলোর indentation ২ স্পেস থেকে `tab`-এ রূপান্তরিত হয়েছে। কোনো কোডের লজিক বা আচরণ পরিবর্তন হয়নি।

---

### ৩. `package.json` — Biome Dependency ও Scripts

#### কেন আপডেট করা হয়েছে?

`@biomejs/biome` devDependency হিসেবে যুক্ত হওয়ার পাশাপাশি টার্মিনালে সহজে `bun run check` ও `bun run check:write` চালানোর জন্য `"scripts"` সেকশনে কমান্ডগুলো যোগ করা হয়েছে।

#### পরিবর্তিত অংশ

```json
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "tsx watch src/server.ts",
    "check": "biome check .",
    "check:write": "biome check --write ."
  },
```
```json
  "devDependencies": {
    "@biomejs/biome": "^2.6.12",
    ...
  }
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **`"check": "biome check ."`**: প্রজেক্টের সব ফাইল ফরম্যাট, lint এবং import order ঠিক আছে কিনা তা শুধু চেক করে (কোনো ফাইল পরিবর্তন করে না)।
- **`"check:write": "biome check --write ."`**: প্রজেক্টের সব ফাইলে lint চেক করে এবং অটো-ফরম্যাটিং ও import sorting সাথে সাথে ফাইলে লিখে (fix করে) দেয়।
- **`"@biomejs/biome": "^2.6.12"`**: development সময়ের জন্য Biome CLI প্যাকেজটি `devDependencies`-এ সংযুক্ত হয়েছে।

---

### ৪. `README.md` — Setup Guide আপডেট

#### কেন আপডেট করা হয়েছে?

`AGENTS.md`-এর ৫ নম্বর নিয়ম অনুযায়ী প্রজেক্টে নতুন কোনো package বা setup ধাপ যোগ হলেই `README.md` আপডেট রাখতে হয়, যাতে নতুন কেউ প্রজেক্ট সেটআপ করলে একসাথে Biome-ও ইনস্টল ও কনফিগার করতে পারে।

#### যোগ করা অংশ

- **Step ৩**: `bun add -d ... @biomejs/biome`
- **Biome Initialize**: `bunx biome init` কমান্ড যোগ করা হয়েছে।
- **Step ৭**: `package.json`-এর `"scripts"` উদাহরণে `"check"` ও `"check:write"` যোগ করা হয়েছে।
- **Step ৮**: `bun run check` এবং `bun run check:write` চালানোর নির্দেশনা যোগ করা হয়েছে।

---

### ৫. `bun.lock`, `AGENTS.md`, `doc/education/*.md`

- **`bun.lock`**: `@biomejs/biome` প্যাকেজের exact version ও sub-dependency লক করার জন্য Bun স্বয়ংক্রিয়ভাবে আপডেট করেছে।
- **`AGENTS.md` ও `doc/education/*.md`**: `bun run check:write` চালানোর ফলে Markdown whitespace/formatting পরিষ্কার হয়েছে।
