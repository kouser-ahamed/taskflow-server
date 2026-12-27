# Commit: `feat: setup drizzle orm and postgresql connection`

## Part 1: English Version

This document explains integrating **Drizzle ORM** and **PostgreSQL (`pg`)**, validating `DATABASE_URL`, creating the database instance (`src/db/index.ts`), adding the connection test script (`src/index.ts`), and updating the config and documentation files.

---

### Summary of Changes

1. **`src/config/env.ts`**: Reads `DATABASE_URL` from `.env` and throws an error on startup if missing.
2. **`src/db/index.ts`**: Initializes and exports the Drizzle ORM `db` instance using `drizzle-orm/node-postgres`.
3. **`src/index.ts`**: Standalone script to test the database connection with `select now()` and close the pool afterward.
4. **`.env.example`**: Added a template `DATABASE_URL` for onboarding.
5. **`package.json` & `bun.lock`**: Installed `drizzle-orm`, `pg`, `drizzle-kit`, and `@types/pg`.
6. **`README.md`**: Updated `bun add` and `bun add -d` commands with the new packages.

---

### 1. `src/config/env.ts` — Environment Variable Validation

#### File Purpose

Validates that `DATABASE_URL` is present at startup so the app fails fast with a clear message instead of throwing obscure connection errors later at runtime.

#### Full Code & Line-by-Line Explanation

```ts
import "dotenv/config"

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
	throw new Error("DATABASE_URL is not defined in the environment variables")
}

export const env = {
	DATABASE_URL,
	PORT: Number(process.env.PORT ?? 9000),
}
```

- **Line 1 (`import "dotenv/config"`)**: Loads variables from `.env` into `process.env`.
- **Line 3 (`const DATABASE_URL = process.env.DATABASE_URL`)**: Reads `DATABASE_URL`, which initially has TypeScript type `string | undefined`.
- **Lines 4–6 (`if (!DATABASE_URL) { throw new Error(...) }`)**:
  - Throws an explicit error if `DATABASE_URL` is missing or empty.
  - Performs TypeScript **type narrowing**, guaranteeing `DATABASE_URL` is strictly `string` below this check.
- **Lines 8–11 (`export const env = { ... }`)**:
  - `DATABASE_URL`: Exports the validated `string` connection URI.
  - `PORT: Number(process.env.PORT ?? 9000)`: Parses `PORT` as a number with `9000` as fallback.

---

### 2. `src/db/index.ts` — Drizzle Database Instance

#### File Purpose

Provides a single centralized `db` instance (backed by a `pg` connection pool) so every service and module can run type-safe queries.

#### Full Code & Line-by-Line Explanation

```ts
import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "../config/env"

export const db = drizzle({
	connection: { connectionString: env.DATABASE_URL },
	logger: true,
})
```

- **Line 1 (`import { drizzle } from "drizzle-orm/node-postgres"`)**: Imports Drizzle's PostgreSQL adapter for the `pg` driver.
- **Line 2 (`import { env } from "../config/env"`)**: Imports the validated `env` object.
- **Lines 4–7 (`export const db = drizzle({ ... })`)**:
  - `connection: { connectionString: env.DATABASE_URL }`: Configures the PostgreSQL connection pool using `env.DATABASE_URL`.
  - `logger: true`: Logs executed SQL queries (`Query: select now()`) to the console during development.

---

### 3. `src/index.ts` — Database Connection Test Script

#### File Purpose

A standalone script executed with `bunx tsx src/index.ts` to verify that PostgreSQL connectivity and Drizzle ORM work properly.

#### Full Code & Line-by-Line Explanation

```ts
import { db } from "./db/index"

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()")
		console.log("Database connection successful...!")
		console.log(result.rows)
	} catch (error) {
		console.error("Database connection failed:", error)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
```

- **Line 1 (`import { db } from "./db/index"`)**: Imports the `db` instance.
- **Line 3 (`const main = async () => {`)**: Defines an `async` function since database queries return Promises.
- **Lines 4–7 (`try { ... }`)**:
  - `await db.execute<{ now: Date }>("select now()")`: Executes `select now()` to fetch the current database timestamp, typed with `<{ now: Date }>`.
  - `console.log("Database connection successful...!")`: Prints a success message.
  - `console.log(result.rows)`: Prints the returned rows array (`[ { now: ... } ]`).
- **Lines 8–10 (`catch (error) { ... }`)**:
  - `console.error(...)`: Logs any connection or query error.
  - `process.exitCode = 1`: Sets exit code `1` without calling `process.exit(1)` immediately, allowing the `finally` block to finish cleanly.
- **Lines 11–13 (`finally { await db.$client.end() }`)**: Closes the `pg` connection pool whether the query succeeded or failed so the script exits cleanly instead of hanging.
- **Line 16 (`main()`)**: Runs `main()` immediately.

---

### 4. `.env.example`, `package.json`, `bun.lock`, `README.md`

- **`.env.example`**: Added `DATABASE_URL=postgresql://postgres:your_password@localhost:5432/taskflow` as a template without exposing real credentials.
- **`package.json` & `bun.lock`**: Added `"drizzle-orm": "1.0.0-rc.6"` (pinned with `-E`), `"pg": "^8.23.1"`, `"drizzle-kit": "1.0.0-rc.6"` (`-E`), and `"@types/pg": "^8.23.1"`.
- **`README.md`**: Updated Step ২ and Step ৩ with the exact `bun add` and `bun add -d` commands.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে প্রজেক্টে **Drizzle ORM** ও **PostgreSQL (`pg`)** যুক্ত করা, `DATABASE_URL` ভ্যালিডেশন, ডাটাবেজ কানেকশন (`src/db/index.ts`), কানেকশন টেস্ট স্ক্রিপ্ট (`src/index.ts`), এবং সংশ্লিষ্ট কনফিগ ও ডকুমেন্টেশন ফাইলগুলোর প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/config/env.ts`**: `.env` থেকে `DATABASE_URL` পড়া এবং সেটি না থাকলে শুরুতেই এরর থ্রো করে ভ্যালিডেট করা হয়েছে।
2. **`src/db/index.ts`**: `drizzle-orm/node-postgres` ব্যবহার করে PostgreSQL ডাটাবেজের সাথে কানেকশন ও `db` ইনস্ট্যান্স তৈরি করা হয়েছে।
3. **`src/index.ts`**: `select now()` কুয়েরি চালিয়ে ডাটাবেজ কানেকশন টেস্ট করার এবং কাজ শেষে পুল ক্লোজ করার স্ক্রিপ্ট তৈরি করা হয়েছে।
4. **`.env.example`**: নতুন ডেভেলপারদের জন্য `DATABASE_URL`-এর নমুনা ফরম্যাট যোগ করা হয়েছে।
5. **`package.json` ও `bun.lock`**: `drizzle-orm`, `pg`, `drizzle-kit` এবং `@types/pg` প্যাকেজগুলো যুক্ত হয়েছে।
6. **`README.md`**: নতুন ইন্সটল করা সব প্যাকেজের `bun add` ও `bun add -d` কমান্ডগুলো আপডেট করা হয়েছে।

---

### ১. `src/config/env.ts` — Environment Variable Validation

#### কেন এই ফাইলটি আপডেট করা হয়েছে?

ডাটাবেজ কানেক্ট করার জন্য `DATABASE_URL` অপরিহার্য। যদি `.env` ফাইলে `DATABASE_URL` সেট করা না থাকে, তাহলে রানটাইমে অস্পষ্ট ডাটাবেজ এরর পাওয়ার বদলে অ্যাপ চালু হওয়ার সময়ই স্পষ্ট এরর দেখানোর জন্য এখানে ভ্যালিডেশন যোগ করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import "dotenv/config"

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
	throw new Error("DATABASE_URL is not defined in the environment variables")
}

export const env = {
	DATABASE_URL,
	PORT: Number(process.env.PORT ?? 9000),
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import "dotenv/config"`)**: `.env` ফাইল থেকে সব environment variable পড়ে `process.env`-তে লোড করে।
- **Line 3 (`const DATABASE_URL = process.env.DATABASE_URL`)**: `process.env` থেকে `DATABASE_URL`-এর মান একটি লোকাল কনস্ট্যান্টে নেওয়া হয়েছে। এর ফলে TypeScript-এ এর টাইপ থাকে `string | undefined`।
- **Lines 4–6 (`if (!DATABASE_URL) { throw new Error(...) }`)**:
  - `DATABASE_URL` ফাঁকা বা অনুপস্থিত হলে প্রোগ্রাম এখানেই থেমে যাবে এবং স্পষ্ট একটি Error মেসেজ দেবে।
  - এর আরেকটি বড় সুবিধা হলো TypeScript-এর **type narrowing**: এই `if` চেকের পর নিচের লাইনগুলোতে `DATABASE_URL`-এর টাইপ নিশ্চিতভাবে `string` হয়ে যায় (`undefined` আর থাকে না)।
- **Lines 8–11 (`export const env = { ... }`)**:
  - `DATABASE_URL`: নিশ্চিত `string` টাইপের কানেকশন ইউআরএল এক্সপোর্ট করা হয়েছে।
  - `PORT: Number(process.env.PORT ?? 9000)`: `.env`-এ `PORT` থাকলে সেটি, না থাকলে ডিফল্ট `9000` সংখ্যা হিসেবে এক্সপোর্ট করা হয়েছে।

---

### ২. `src/db/index.ts` — Drizzle Database Instance

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

প্রজেক্টের সব সার্ভিস ও মডিউল থেকে ডাটাবেজে কুয়েরি চালানোর জন্য একটি কেন্দ্রীয় `db` ইনস্ট্যান্স প্রয়োজন। `src/db/index.ts` সেই একক ডাটাবেজ কানেকশন পুল ও Drizzle ORM ইনস্ট্যান্স তৈরি করে এক্সপোর্ট করে।

#### সম্পূর্ণ কোড

```ts
import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "../config/env"

export const db = drizzle({
	connection: { connectionString: env.DATABASE_URL },
	logger: true,
})
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { drizzle } from "drizzle-orm/node-postgres"`)**: `pg` (`node-postgres`) ড্রাইভারের সাথে কাজ করার জন্য Drizzle-এর নির্দিষ্ট `drizzle` ফাংশনটি ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import { env } from "../config/env"`)**: ভ্যালিডেট করা `DATABASE_URL` পাওয়ার জন্য `env` অবজেক্ট ইম্পোর্ট করা হয়েছে।
- **Lines 4–7 (`export const db = drizzle({ ... })`)**:
  - `connection: { connectionString: env.DATABASE_URL }`: PostgreSQL কানেকশন স্ট্রিং দিয়ে `pg` কানেকশন পুল তৈরি করে Drizzle-কে সংযুক্ত করা হয়েছে।
  - `logger: true`: ডেভেলপমেন্টের সময় প্রতিটি SQL কুয়েরি (`Query: select now()`) টার্মিনালে লগ হিসেবে দেখানোর জন্য `logger: true` চালু রাখা হয়েছে।

---

### ৩. `src/index.ts` — Database Connection Test Script

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

নতুন ডাটাবেজ সেটআপ ঠিকভাবে কাজ করছে কিনা তা যাচাই করার জন্য `bunx tsx src/index.ts` দিয়ে সরাসরি চালানো যায় এমন একটি স্বতন্ত্র টেস্ট স্ক্রিপ্ট হিসেবে এটি তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import { db } from "./db/index"

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()")
		console.log("Database connection successful...!")
		console.log(result.rows)
	} catch (error) {
		console.error("Database connection failed:", error)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { db } from "./db/index"`)**: তৈরি করা `db` ইনস্ট্যান্স ইম্পোর্ট করা হয়েছে।
- **Line 3 (`const main = async () => {`)**: ডাটাবেজ কুয়েরি asynchronous (`Promise` রিটার্ন করে) হওয়ায় `async` ফাংশন ব্যবহার করা হয়েছে।
- **Lines 4–7 (`try { ... }`)**:
  - `await db.execute<{ now: Date }>("select now()")`: PostgreSQL-এ বর্তমান সময় জানার সহজ `select now()` SQL কুয়েরি চালানো হয়েছে। জেনেরিক টাইপ `<{ now: Date }>` দেওয়ায় `result.rows`-এ প্রতিটি রো-এর টাইপ নিরাপদভাবে পাওয়া যায়।
  - `console.log("Database connection successful...!")`: কুয়েরি সফল হলে কনফার্মেশন মেসেজ প্রিন্ট করে।
  - `console.log(result.rows)`: ডাটাবেজ থেকে আসা রেজাল্ট রো অ্যারে (`[ { now: ... } ]`) প্রিন্ট করে।
- **Lines 8–10 (`catch (error) { ... }`)**:
  - `console.error("Database connection failed:", error)`: কানেকশন বা কুয়েরিতে কোনো সমস্যা হলে মূল এররটি দেখায়।
  - `process.exitCode = 1`: `process.exit(1)` সরাসরি কল না করে `exitCode = 1` সেট করা হয়েছে, যাতে `finally` ব্লকটি শেষ হওয়ার পরেই প্রসেস `1` (failure) কোড নিয়ে বন্ধ হয়।
- **Lines 11–13 (`finally { await db.$client.end() }`)**:
  - কুয়েরি সফল হোক বা ব্যর্থ, কাজ শেষে `pg` কানেকশন পুল (`db.$client.end()`) বন্ধ করে দেওয়া হয়েছে। তা না হলে ওপেন কানেকশনের কারণে স্ক্রিপ্টটি টার্মিনালে ঝুলে থাকত (exit হতো না)।
- **Line 16 (`main()`)**: ফাইলটি রান হওয়ার সাথে সাথে `main` ফাংশন কল করে টেস্ট শুরু করে।

---

### ৪. `.env.example`, `package.json`, `bun.lock`, `README.md`

#### `.env.example`

```env
PORT=9000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/taskflow
```

- আসল পাসওয়ার্ড `.env`-এ রেখে (যা `.gitignore`-এ আছে), `.env.example`-এ একটি টেমপ্লেট রাখা হয়েছে যাতে প্রজেক্ট ক্লোন করা কেউ বুঝতে পারে কোন কোন variable সেট করতে হবে।

#### `package.json` ও `bun.lock`

- **`dependencies`:** `"drizzle-orm": "1.0.0-rc.6"` (`-E` দিয়ে exact version পিন করা) এবং `"pg": "^8.23.1"` যোগ হয়েছে।
- **`devDependencies`:** `"drizzle-kit": "1.0.0-rc.6"` (`-E` দিয়ে exact version) এবং `"@types/pg": "^8.23.1"` যোগ হয়েছে।
- **`bun.lock`:** নতুন প্যাকেজগুলোর exact dependency tree সংরক্ষণ করতে আপডেট হয়েছে।

#### `README.md`

- **Step ২**: `bun add express cors cookie-parser dotenv pg` এবং `bun add -E drizzle-orm@rc` আপডেট করা হয়েছে।
- **Step ৩**: `bun add -d ... @types/pg` এবং `bun add -d -E drizzle-kit@rc` আপডেট করা হয়েছে।
