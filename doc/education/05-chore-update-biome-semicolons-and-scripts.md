# Commit: `chore: update biome semicolons and scripts`

## Part 1: English Version

This document explains adding `"semicolons": "asNeeded"` to `biome.json`, adding `lint` and `format` scripts to `package.json`, and the formatting updates applied via `bun run check:write`.

---

### Summary of Changes

1. **`biome.json`**: Added `"semicolons": "asNeeded"` under JavaScript/TypeScript formatter settings.
2. **`src/config/env.ts`, `src/app.ts`, `src/server.ts`**: Removed unnecessary trailing semicolons (`;`) according to the new rule.
3. **`package.json`**: Added separate `"lint"` and `"format"` scripts.
4. **`README.md`**: Added the new `lint` and `format` scripts to the Step ৭ example.

---

### 1. `biome.json` — Semicolons Rule Update

#### File Purpose

By default, Biome appends semicolons (`;`) at the end of every statement. Setting `"semicolons": "asNeeded"` keeps semicolons only where required by JavaScript syntax, making the codebase cleaner.

#### Modified Code

```json
	"javascript": {
		"formatter": {
			"quoteStyle": "double",
			"semicolons": "asNeeded"
		}
	},
```

#### Line-by-Line Explanation

- **Line 23 (`"quoteStyle": "double",`)**: Ensures double quotes for strings in JS/TS files.
- **Line 24 (`"semicolons": "asNeeded"`)**: Omits unnecessary semicolons wherever ASI (Automatic Semicolon Insertion) is safe.

---

### 2. `src/config/env.ts`, `src/app.ts`, `src/server.ts` — Semicolon-free Formatting

#### Why These Changed

Running `bun run check:write` removed unnecessary trailing `;` characters in these three files to match `"semicolons": "asNeeded"`. No logic or runtime behavior changed.

---

### 3. `package.json` — `lint` & `format` Scripts

#### File Purpose

Provides dedicated scripts to run only linting or only formatting independently instead of always running both together with `check`.

#### Modified Code

```json
	"scripts": {
		"test": "echo \"Error: no test specified\" && exit 1",
		"dev": "tsx watch src/server.ts",
		"check": "biome check .",
		"check:write": "biome check --write .",
		"lint": "biome lint",
		"format": "biome format --write"
	},
```

#### Line-by-Line Explanation

- **Line 11 (`"lint": "biome lint",`)**: Runs only Biome's lint rules without formatting files.
- **Line 12 (`"format": "biome format --write"`)**: Applies only Biome's formatting rules (tabs and semicolons) and writes changes to disk.

---

### 4. `README.md` — Scripts Documentation Update

- **Step ৭**: Added `"lint": "biome lint"` and `"format": "biome format --write"` to match `package.json`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `biome.json`-এ `"semicolons": "asNeeded"` যোগ করা, `package.json`-এ `lint` ও `format` স্ক্রিপ্ট যুক্ত করা এবং `bun run check:write` চালানোর ফলে প্রজেক্টের ফাইলগুলোতে যে পরিবর্তন এসেছে তা বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`biome.json`**: JavaScript/TypeScript ফরম্যাটারে `"semicolons": "asNeeded"` নিয়ম যোগ করা হয়েছে।
2. **`src/config/env.ts`, `src/app.ts`, `src/server.ts`**: নতুন নিয়ম অনুযায়ী অপ্রয়োজনীয় semicolon (`;`) সরিয়ে ফাইলগুলো ফরম্যাট করা হয়েছে।
3. **`package.json`**: আলাদাভাবে lint ও format চালানোর জন্য `"lint"` এবং `"format"` স্ক্রিপ্ট যোগ করা হয়েছে।
4. **`README.md`**: Step ৭-এর `"scripts"` উদাহরণে নতুন `lint` ও `format` স্ক্রিপ্ট দুটি যোগ করা হয়েছে।

---

### ১. `biome.json` — Semicolons Rule আপডেট

#### কেন পরিবর্তন করা হয়েছে?

ডিফল্টভাবে Biome প্রতিটি স্টেটমেন্টের শেষে semicolon (`;`) রাখে। `"semicolons": "asNeeded"` সেট করার ফলে শুধু যেখানে JavaScript সিনট্যাক্সের জন্য অপরিহার্য সেখানেই semicolon থাকবে, বাকি জায়গায় কোড আরও পরিচ্ছন্ন দেখাবে।

#### পরিবর্তিত কোড অংশ

```json
	"javascript": {
		"formatter": {
			"quoteStyle": "double",
			"semicolons": "asNeeded"
		}
	},
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 23 (`"quoteStyle": "double",`)**: JS/TS ফাইলে স্ট্রিংয়ের জন্য double quote ব্যবহার নিশ্চিত করে।
- **Line 24 (`"semicolons": "asNeeded"`)**: স্টেটমেন্টের শেষে অপ্রয়োজনীয় semicolon বাদ দেয় (ASI—Automatic Semicolon Insertion নিরাপদ থাকলে semicolon রাখে না)।

---

### ২. `src/config/env.ts`, `src/app.ts`, `src/server.ts` — Semicolon-free Formatting

#### কেন পরিবর্তন হয়েছে?

`bun run check:write` চালানোর পর `biome.json`-এর নতুন `"semicolons": "asNeeded"` নিয়ম অনুযায়ী এই তিনটি ফাইলের স্টেটমেন্ট শেষের অপ্রয়োজনীয় `;` সরানো হয়েছে। কোডের লজিক বা কার্যকারিতায় কোনো পরিবর্তন আসেনি।

---

### ৩. `package.json` — `lint` ও `format` Scripts

#### কেন যোগ করা হয়েছে?

সবসময় `check` বা `check:write` দিয়ে একসাথে সব না চালিয়ে, প্রয়োজন অনুযায়ী শুধু lint বা শুধু format আলাদাভাবে চালানোর সুবিধার্থে এই দুটি স্ক্রিপ্ট যোগ করা হয়েছে।

#### পরিবর্তিত কোড অংশ

```json
	"scripts": {
		"test": "echo \"Error: no test specified\" && exit 1",
		"dev": "tsx watch src/server.ts",
		"check": "biome check .",
		"check:write": "biome check --write .",
		"lint": "biome lint",
		"format": "biome format --write"
	},
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 11 (`"lint": "biome lint",`)**: প্রজেক্টের ফাইলগুলোতে শুধু lint rule চেক করে (কোড ফরম্যাট করে না)।
- **Line 12 (`"format": "biome format --write"`)**: প্রজেক্টের ফাইলগুলোতে শুধু কোড ফরম্যাটিং (`biome.json` অনুযায়ী tab ও semicolon নিয়ম) প্রয়োগ করে ও সেভ করে।

---

### ৪. `README.md` — Scripts ডকুমেন্টেশন আপডেট

- **Step ৭**: `package.json`-এর `"scripts"` অংশের সাথে মিল রেখে `"lint": "biome lint"` এবং `"format": "biome format --write"` উদাহরণে যুক্ত করা হয়েছে।
