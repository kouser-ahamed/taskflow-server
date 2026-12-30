# Commit: `chore: configure @/ path alias and add typecheck script`

## Part 1: English Version

This document explains configuring the `@/*` TypeScript path alias in `tsconfig.json`, updating cross-folder imports across `src/` to use `@/`, and adding the `"typecheck": "tsc --noEmit"` script to `package.json` and `README.md`.

---

### Summary of Changes

1. **`src/db/index.ts`, `src/modules/user/*`, `src/app.ts`, `src/server.ts`**: Replaced relative cross-folder imports (`../`, `../../`, `./errors/...`, etc.) with clean `@/` path-alias imports.
2. **`tsconfig.json`**: Added `"paths": { "@/*": ["./src/*"] }` so TypeScript and `tsx` resolve `@/` directly to `src/`.
3. **`package.json` & `README.md`**: Added `"typecheck": "tsc --noEmit"` under `"scripts"`.

---

### 1. `src/db/index.ts` — Using `@/config/env`

#### File Purpose

Imports the validated `env` config using the `@/` alias instead of `../config/env`.

#### Modified Code

```ts
import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "@/config/env"
```

- **Line 2**: Replaced `../config/env` with `@/config/env`.

---

### 2. `src/modules/user/` — Using `@/` in Repository, Controller, and Routes

#### File Purpose

Removes deep relative `../../` paths so files stay easy to read and move around without breaking import paths.

#### Modified Code

- **`src/modules/user/user.repository.ts`**:
```ts
import { eq } from "drizzle-orm"
import { db } from "@/db/index"
import { type NewUser, usersTable } from "@/db/schema/users"
```

- **Lines 2–3**: Replaced `../../db/index.js` and `../../db/schema/users` with `@/db/index` and `@/db/schema/users`.

* **`src/modules/user/user.controller.ts`**:
```ts
import type { Request, Response } from "express"
import * as userService from "@/modules/user/user.service"
import { sendResponse } from "@/utils/sendResponse"
```

- **Lines 2–3**: Updated imports to `@/modules/user/user.service` and `@/utils/sendResponse` (sorted by Biome).

* **`src/modules/user/user.routes.ts`**:
```ts
import { Router } from "express"
import { validateRequest } from "@/middlewares/validateRequest"
```

- **Line 2**: Replaced `../../middlewares/validateRequest` with `@/middlewares/validateRequest`.

---

### 3. `src/app.ts` & `src/server.ts` — Using `@/` in App and Server Entry

#### Modified Code

- **`src/app.ts`**:
```ts
import { globalErrorHandler } from "@/errors/globalErrorHandler"
import { userRoutes } from "@/modules/user/user.routes"
import { sendResponse } from "@/utils/sendResponse"
```

- **Lines 4–6**: Replaced `./errors/...`, `./modules/...`, and `./utils/...` with `@/` imports.

* **`src/server.ts`**:
```ts
import { app } from "@/app"
import { env } from "@/config/env"
```

- **Lines 1–2**: Replaced `./app` and `./config/env` with `@/app` and `@/config/env`.

---

### 4. `tsconfig.json`, `package.json`, `README.md` — Path Alias & `typecheck` Script

#### Modified Code

- **`tsconfig.json`**:
```json
		"paths": {
			"@/*": ["./src/*"]
		},
```

- **Lines 5–7**: Maps `@/*` imports to `./src/*` for TypeScript and `tsx`.

* **`package.json` & `README.md`**:
```json
		"typecheck": "tsc --noEmit",
```

- **Line 9 (`package.json`)**: Adds `bun run typecheck` to run `tsc --noEmit` without emitting compiled files. Updated `README.md` Step ৭ to match.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `tsconfig.json`-এ `@/*` পাথ অ্যালাইয়াস সেটআপ করা, `src/`-এর বিভিন্ন ফাইলে রিলেটিভ ইম্পোর্টের বদলে `@/` ব্যবহার করা এবং `package.json` ও `README.md`-তে `"typecheck": "tsc --noEmit"` স্ক্রিপ্ট যোগ করার প্রতিটি পরিবর্তন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/index.ts`, `src/modules/user/*`, `src/app.ts`, `src/server.ts`**: লম্বা রিলেটিভ ইম্পোর্ট (`../`, `../../`, `./errors/...`) পরিবর্তন করে পরিষ্কার `@/` পাথ অ্যালাইয়াস ব্যবহার করা হয়েছে।
2. **`tsconfig.json`**: `"paths": { "@/*": ["./src/*"] }` যোগ করা হয়েছে যাতে TypeScript ও `tsx` `@/`-কে সরাসরি `src/` হিসেবে চিনতে পারে।
3. **`package.json` ও `README.md`**: `"scripts"` অংশে `"typecheck": "tsc --noEmit"` যোগ করা হয়েছে।

---

### ১. `src/db/index.ts` — `@/config/env` ব্যবহার

#### কেন পরিবর্তন করা হয়েছে?

`../config/env`-এর বদলে `@/config/env` ব্যবহার করলে ফাইলটি প্রজেক্টের যেকোনো ফোল্ডার থেকে সহজেই বোঝা ও ইম্পোর্ট করা যায়।

#### পরিবর্তিত কোড

```ts
import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "@/config/env"
```

- **Line 2**: `../config/env` পরিবর্তন করে `@/config/env` করা হয়েছে।

---

### ২. `src/modules/user/` — Repository, Controller ও Routes-এ `@/` ব্যবহার

#### কেন পরিবর্তন করা হয়েছে?

গভীর `../../` রিলেটিভ পাথ বাদ দিয়ে `@/` ব্যবহার করলে কোড পড়া সহজ হয় এবং ফাইল মুভ করলেও ইম্পোর্ট ভেঙে যাওয়ার ভয় থাকে না।

#### পরিবর্তিত কোড

- **`src/modules/user/user.repository.ts`**:
```ts
import { eq } from "drizzle-orm"
import { db } from "@/db/index"
import { type NewUser, usersTable } from "@/db/schema/users"
```

- **Lines 2–3**: `../../db/index.js` এবং `../../db/schema/users` পরিবর্তন করে `@/db/index` ও `@/db/schema/users` করা হয়েছে।

* **`src/modules/user/user.controller.ts`**:
```ts
import type { Request, Response } from "express"
import * as userService from "@/modules/user/user.service"
import { sendResponse } from "@/utils/sendResponse"
```

- **Lines 2–3**: `@/modules/user/user.service` এবং `@/utils/sendResponse` ব্যবহার করা হয়েছে (Biome অনুযায়ী সাজানো)।

* **`src/modules/user/user.routes.ts`**:
```ts
import { Router } from "express"
import { validateRequest } from "@/middlewares/validateRequest"
```

- **Line 2**: `../../middlewares/validateRequest` পরিবর্তন করে `@/middlewares/validateRequest` করা হয়েছে।

---

### ৩. `src/app.ts` ও `src/server.ts` — App ও Server-এ `@/` ব্যবহার

#### পরিবর্তিত কোড

- **`src/app.ts`**:
```ts
import { globalErrorHandler } from "@/errors/globalErrorHandler"
import { userRoutes } from "@/modules/user/user.routes"
import { sendResponse } from "@/utils/sendResponse"
```

- **Lines 4–6**: `./errors/...`, `./modules/...`, ও `./utils/...` পরিবর্তন করে `@/` ব্যবহার করা হয়েছে।

* **`src/server.ts`**:
```ts
import { app } from "@/app"
import { env } from "@/config/env"
```

- **Lines 1–2**: `./app` এবং `./config/env` পরিবর্তন করে `@/app` ও `@/config/env` করা হয়েছে।

---

### ৪. `tsconfig.json`, `package.json`, `README.md` — Path Alias ও `typecheck` Script

#### পরিবর্তিত কোড

- **`tsconfig.json`**:
```json
		"paths": {
			"@/*": ["./src/*"]
		},
```

- **Lines 5–7**: `@/*` ইম্পোর্টগুলোকে `./src/*`-এ ম্যাপ করে দেয়।

* **`package.json` ও `README.md`**:
```json
		"typecheck": "tsc --noEmit",
```

- **Line 9 (`package.json`)**: `bun run typecheck` চালিয়ে কোনো JavaScript ফাইল তৈরি না করেই পুরো প্রজেক্টের TypeScript টাইপ চেক করার জন্য যোগ করা হয়েছে এবং `README.md`-এর Step ৭-এও আপডেট করা হয়েছে।
