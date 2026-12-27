# Commit: `feat: setup express app, server entry point, env config, and gitignore`

## Part 1: English Version

This document explains every file added or updated in this commit, why each file is separated, and what every line of code does.

---

### Summary of Changes

1. **`src/config/env.ts`**: Loads environment variables from `.env` and exports them in a type-safe object.
2. **`src/app.ts`**: Creates the Express application, configures core middlewares (`cors`, `cookie-parser`, `express.json`, `express.urlencoded`), and sets up the root route (`GET /`).
3. **`src/server.ts`**: Serves as the entry point that starts the HTTP server on `env.PORT`.
4. **`.gitignore`**: Excludes dependencies, build outputs, logs, caches, IDE files, and sensitive `.env` files from Git tracking.

---

### 1. `src/config/env.ts` — Environment Variable Configuration

#### File Purpose

Instead of reading `process.env.PORT` or secret keys directly throughout the codebase, centralizing them in a single config file keeps the code clean, makes default values easy to manage, and ensures type safety (`number`, `string`).

#### Full Code & Line-by-Line Explanation

```ts
import "dotenv/config"

export const env = {
	PORT: Number(process.env.PORT ?? 9000),
}
```

- **Line 1 (`import "dotenv/config"`)**: Automatically reads the `.env` file from the project root and loads its key-value pairs into Node.js's `process.env` object. Placed at the very top so `.env` is loaded before `process.env.PORT` is accessed below.
- **Line 3 (`export const env = {`)**: Exports an `env` object so any file (`server.ts`, database config, etc.) can import and use `env.PORT`.
- **Line 4 (`PORT: Number(process.env.PORT ?? 9000),`)**:
  - `process.env.PORT ?? 9000`: Uses `PORT` from `.env` if defined; otherwise falls back to `9000` when `PORT` is `null` or `undefined`.
  - `Number(...)`: All values in `process.env` are strings (e.g., `"9000"`), so `Number()` converts it into a numeric port (`9000`).

---

### 2. `src/app.ts` — Express Application & Middlewares

#### File Purpose

`app.ts` holds only the Express app instance, middlewares, and routes, while `server.ts` handles starting the server (`app.listen`). Separating them allows `app` to be imported independently in tests (e.g., Supertest) or serverless environments without binding to a port.

#### Full Code & Line-by-Line Explanation

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})
```

- **Line 1 (`import cookieParser from "cookie-parser"`)**: Imports the `cookie-parser` middleware to parse incoming `Cookie` headers into `req.cookies`.
- **Line 2 (`import cors from "cors"`)**: Imports `cors` to allow cross-origin API requests from allowed frontend origins (e.g., `http://localhost:3000` to `http://localhost:9000`).
- **Line 3 (`import express, { type Request, type Response } from "express"`)**:
  - `express`: The core Express framework function.
  - `{ type Request, type Response }`: TypeScript type-only imports used to type `req` and `res` in route handlers (erased at runtime).
- **Line 5 (`export const app = express()`)**: Creates the Express application instance and exports it as a named export (`app`) for `server.ts` to import.
- **Lines 7–10 (`corsOptions`)**:
  - `origin: ["http://localhost:3000"]`: Allows CORS requests only from `http://localhost:3000` (typical React/Next.js frontend).
  - `optionsSuccessStatus: 200`: Sets the HTTP status for preflight `OPTIONS` requests to `200` for compatibility with older browsers/clients.
- **Line 12 (`app.use(cors(corsOptions))`)**: Registers the `cors` middleware globally with `corsOptions`.
- **Line 13 (`app.use(cookieParser())`)**: Registers `cookieParser` so cookies are parsed on every incoming request.
- **Line 14 (`app.use(express.json())`)**: Registers Express's built-in JSON body parser (`Content-Type: application/json`) to populate `req.body`.
- **Line 15 (`app.use(express.urlencoded({ extended: true }))`)**: Parses URL-encoded form data (`application/x-www-form-urlencoded`); `extended: true` enables parsing nested objects and arrays.
- **Lines 17–23 (`app.get("/", ...)`)**:
  - `app.get("/", (_req: Request, res: Response) => { ... })`: Handles `GET` requests to `/`. `_req` uses a leading underscore to avoid unused-parameter warnings.
  - `res.status(200).json({ ... })`: Sends a `200 OK` JSON response containing `success: true`, `message: "This is root route"`, and `author: "Kouser Ahamed"` to verify the server is running.

---

### 3. `src/server.ts` — Server Entry Point

#### File Purpose

The `"dev": "tsx watch src/server.ts"` script in `package.json` starts the application from this file. It brings `app` and `env` together to boot the server and handle startup errors.

#### Full Code & Line-by-Line Explanation

```ts
import { app } from "./app"
import { env } from "./config/env"

const startServer = () => {
	try {
		app.listen(env.PORT, () => {
			console.log(`Server is running on http://localhost:${env.PORT}`)
		})
	} catch (error) {
		console.error("Failed to start server:", error)
		process.exit(1)
	}
}

startServer()
```

- **Line 1 (`import { app } from "./app"`)**: Imports the Express `app` instance from `src/app.ts`.
- **Line 2 (`import { env } from "./config/env"`)**: Imports `env` from `src/config/env.ts` to read `env.PORT`.
- **Line 4 (`const startServer = () => {`)**: Wraps server startup logic in a clean function (making it easy to convert to `async` later when adding DB/service initialization).
- **Lines 5–8 (`try { app.listen(...) }`)**:
  - `app.listen(env.PORT, () => { ... })`: Binds the Express app to `env.PORT` (e.g., `9000`) and logs `Server is running on http://localhost:9000` once listening.
- **Lines 9–12 (`catch (error) { ... }`)**:
  - `console.error(...)`: Logs any startup error to the console.
  - `process.exit(1)`: Exits the process with failure code `1` so the server doesn't hang in a broken state.
- **Line 15 (`startServer()`)**: Invokes `startServer` immediately when `server.ts` runs.

---

### 4. `.gitignore` — Git Ignore Rules

#### File Purpose

Prevents machine-specific, generated, or sensitive files (such as `.env` and `node_modules/`) from being committed to Git.

#### Section-by-Section Explanation

- **`node_modules/`** (Line 2): Installed dependencies, which can always be restored from `package.json` and `bun.lock`.
- **`dist/`, `build/`, `out/`, `*.tsbuildinfo`** (Lines 5–8): Compiled TypeScript output and incremental build cache files.
- **`.env`, `.env.local`, `.env.*.local`** (Lines 11–13): Sensitive environment variables (API keys, database passwords, local ports); only `.env.example` is tracked.
- **`logs/`, `*.log`, `npm-debug.log*`, `yarn-debug.log*`, `yarn-error.log*`, `pnpm-debug.log*`** (Lines 16–21): Runtime and package manager debug log files.
- **`coverage/`, `.nyc_output/`** (Lines 24–25): Test coverage reports.
- **`.cache/`, `tmp/`, `temp/`** (Lines 28–30): Temporary and cache directories.
- **`.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`, `*.swp`, `*.swo`, `*~`** (Lines 33–39): OS metadata and personal editor/IDE configuration or swap files.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে এই কমিটে যোগ করা ও আপডেট করা প্রতিটি ফাইলের কাজ, কেন ফাইলগুলো আলাদাভাবে তৈরি করা হয়েছে এবং প্রতিটি কোডের লাইন কী কাজ করে তা বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/config/env.ts`**: `.env` ফাইল থেকে environment variables লোড ও টাইপ-সেফভাবে এক্সপোর্ট করা হয়েছে।
2. **`src/app.ts`**: Express অ্যাপ তৈরি, প্রয়োজনীয় middleware (`cors`, `cookie-parser`, `express.json`, `express.urlencoded`) কনফিগার এবং root route (`GET /`) সেটআপ করা হয়েছে।
3. **`src/server.ts`**: অ্যাপটিকে একটি নির্দিষ্ট port-এ (`env.PORT`) চালু করার entry point তৈরি করা হয়েছে।
4. **`.gitignore`**: ভবিষ্যতে আসতে পারে এমন build, log, cache, IDE এবং সংবেদনশীল ফাইল/ফোল্ডারগুলোকে Git tracking থেকে বাদ দেওয়া হয়েছে।

---

### ১. `src/config/env.ts` — Environment Variable Configuration

#### কেন এই ফাইলটি আলাদা রাখা হয়েছে?

পুরো প্রজেক্টে `process.env.PORT` বা অন্যান্য secret key বারবার সরাসরি ব্যবহার না করে একটি কেন্দ্রীয় (`centralized`) config ফাইল থেকে পড়লে কোড পরিষ্কার থাকে, default value সেট করা সহজ হয় এবং টাইপ-সেফটি (`number`, `string`) নিশ্চিত হয়।

#### কোড ও লাইন-বাই-লাইন ব্যাখ্যা

```ts
import "dotenv/config"

export const env = {
	PORT: Number(process.env.PORT ?? 9000),
}
```

- **Line 1 (`import "dotenv/config";`)**: `dotenv` প্যাকেজটি স্বয়ংক্রিয়ভাবে প্রজেক্টের root ডিরেক্টরির `.env` ফাইল পড়ে তার ভেতরের key-value গুলো Node.js-এর `process.env` অবজেক্টে লোড করে দেয়। ফাইলটির একদম শুরুতেই এটি ইম্পোর্ট করা হয়েছে যাতে নিচের লাইনে `process.env.PORT` ব্যবহারের আগেই `.env` লোড হয়ে যায়।
- **Line 3 (`export const env = {`)**: একটি `env` অবজেক্ট এক্সপোর্ট করা হচ্ছে যাতে প্রজেক্টের যেকোনো ফাইল (`server.ts`, database config ইত্যাদি) থেকে `env.PORT` এভাবে ব্যবহার করা যায়।
- **Line 4 (`PORT: Number(process.env.PORT ?? 9000),`)**:
  - `process.env.PORT ?? 9000`: `.env` ফাইলে `PORT` দেওয়া থাকলে সেটি নেবে, আর না দেওয়া থাকলে (`null` বা `undefined` হলে) fallback হিসেবে `9000` ব্যবহার করবে।
  - `Number(...)`: `process.env`-এর সব মান সবসময় `string` হিসেবে আসে (যেমন `"9000"`), তাই `Number()` দিয়ে সেটিকে সংখ্যায় (`9000`) রূপান্তর করা হয়েছে।

---

### ২. `src/app.ts` — Express Application ও Middlewares

#### কেন `app.ts` আর `server.ts` আলাদা?

`app.ts`-এ শুধু Express অ্যাপ, middleware ও route-গুলো রাখা হয়; আর `server.ts`-এ সার্ভার চালু (`app.listen`) করার কাজ থাকে। এর ফলে ভবিষ্যতে testing (যেমন Supertest) বা serverless deployment-এ `app` আলাদাভাবে ইম্পোর্ট করে ব্যবহার করা যায় সার্ভার port-এ লিসেন না করিয়েই।

#### কোড ও লাইন-বাই-লাইন ব্যাখ্যা

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})
```

- **Line 1 (`import cookieParser from "cookie-parser";`)**: ক্লায়েন্ট থেকে আসা HTTP request-এর `Cookie` header পার্স করে সহজে `req.cookies` অবজেক্ট হিসেবে পাওয়ার জন্য `cookie-parser` middleware ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import cors from "cors";`)**: ভিন্ন origin (যেমন frontend `http://localhost:3000` থেকে backend `http://localhost:9000`) থেকে API কল করার অনুমতি দেওয়ার জন্য `cors` প্যাকেজ ইম্পোর্ট করা হয়েছে।
- **Line 3 (`import express, { type Request, type Response } from "express";`)**:
  - `express`: Express ফ্রেমওয়ার্কের মূল ফাংশন।
  - `{ type Request, type Response }`: TypeScript-এর type-only import, যা route handler-এ `req` ও `res`-এর টাইপ নির্ধারণ করে (runtime JavaScript-এ এটি বাদ হয়ে যায়)।
- **Line 5 (`export const app = express();`)**: `express()` কল করে Express অ্যাপ্লিকেশন তৈরি করা হয়েছে এবং named export (`export const app`) হিসেবে এক্সপোর্ট করা হয়েছে যাতে `server.ts` এটি ইম্পোর্ট করতে পারে।
- **Lines 7–10 (`corsOptions`)**:
  - `origin: ["http://localhost:3000"]`: শুধু `http://localhost:3000` (সাধারণত Next.js/React frontend) থেকে আসা request-কে CORS-এর মাধ্যমে অনুমতি দেওয়া হয়েছে।
  - `optionsSuccessStatus: 200`: কিছু পুরোনো ব্রাউজার বা ক্লায়েন্ট preflight `OPTIONS` request-এ `204`-এর বদলে `200` status কোড আশা করে, তাই `200` সেট করা হয়েছে।
- **Line 12 (`app.use(cors(corsOptions));`)**: উপরের `corsOptions` সহ `cors` middleware-টি পুরো অ্যাপে চালু করা হয়েছে।
- **Line 13 (`app.use(cookieParser());`)**: প্রতিটি request-এর cookie parse করার middleware যুক্ত করা হয়েছে।
- **Line 14 (`app.use(express.json());`)**: request body-তে আসা JSON ডেটা (যেমন `Content-Type: application/json`) parse করে `req.body`-তে রাখার জন্য এই built-in middleware ব্যবহার করা হয়েছে।
- **Line 15 (`app.use(express.urlencoded({ extended: true }));`)**: HTML form বা URL-encoded ডেটা (`application/x-www-form-urlencoded`) parse করার জন্য। `extended: true` দেওয়ার ফলে nested object/array-ও parse করা যায়।
- **Lines 17–23 (`app.get("/", ...)`)**:
  - `app.get("/", (_req: Request, res: Response) => { ... })`: `/` (root URL)-এ আসা `GET` request হ্যান্ডেল করে। `_req` এর সামনে `_` দেওয়ার কারণ হলো parameter-টি ফাংশনের ভেতরে ব্যবহার না হওয়ায় TypeScript warning এড়ানো।
  - `res.status(200).json({ ... })`: HTTP status `200 OK` সহ একটি JSON response পাঠায়, যেখানে `success: true`, `message: "This is root route"`, এবং `author: "Kouser Ahamed"` থাকে। সার্ভার ঠিকমতো চলছে কিনা তা যাচাই করার জন্য এটি প্রাথমিক route।

---

### ৩. `src/server.ts` — Server Entry Point

#### কেন এই ফাইলটি প্রয়োজন?

`package.json`-এর `"dev": "tsx watch src/server.ts"` স্ক্রিপ্টটি এই ফাইল থেকেই প্রজেক্ট চালু করে। এটি অ্যাপ (`app`) ও কনফিগ (`env`) একত্র করে সার্ভার স্টার্ট করে এবং startup error হ্যান্ডেল করে।

#### কোড ও লাইন-বাই-লাইন ব্যাখ্যা

```ts
import { app } from "./app"
import { env } from "./config/env"

const startServer = () => {
	try {
		app.listen(env.PORT, () => {
			console.log(`Server is running on http://localhost:${env.PORT}`)
		})
	} catch (error) {
		console.error("Failed to start server:", error)
		process.exit(1)
	}
}

startServer()
```

- **Line 1 (`import { app } from "./app";`)**: `src/app.ts` থেকে এক্সপোর্ট করা Express `app` ইনস্ট্যান্সটি ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import { env } from "./config/env";`)**: `src/config/env.ts` থেকে `env` অবজেক্ট ইম্পোর্ট করা হয়েছে যাতে `env.PORT` ব্যবহার করা যায়।
- **Line 4 (`const startServer = () => {`)**: সার্ভার চালু করার লজিক একটি পরিষ্কার ফাংশনের ভেতর রাখা হয়েছে (ভবিষ্যতে database connection যুক্ত করলে এখানে `async/await` ব্যবহার করা সহজ হবে)।
- **Lines 5–8 (`try { app.listen(...) }`)**:
  - `app.listen(env.PORT, () => { ... })`: Express অ্যাপটিকে নির্ধারিত port-এ (`env.PORT`, যেমন `9000`) incoming HTTP request শোনার জন্য চালু করে। সার্ভার সফলভাবে চালু হলে callback ফাংশনটি চলে এবং কনসোলে `Server is running on http://localhost:9000` প্রিন্ট করে।
- **Lines 9–12 (`catch (error) { ... }`)**:
  - `console.error(...)`: সার্ভার চালু হওয়ার সময় কোনো ত্রুটি ঘটলে error-টি কনসোলে প্রিন্ট করে।
  - `process.exit(1);`: error কোড `1` দিয়ে প্রসেসটি বন্ধ করে দেয় যাতে সার্ভার অসম্পূর্ণ অবস্থায় ঝুলে না থাকে।
- **Line 15 (`startServer();`)**: `server.ts` ফাইলটি রান হওয়ার সাথে সাথে `startServer` ফাংশনটি কল করে সার্ভার চালু করে দেয়।

---

### ৪. `.gitignore` — Git Ignore Rules

#### কেন `.gitignore` আপডেট করা হয়েছে?

প্রজেক্ট বড় হওয়ার সাথে সাথে অনেক ফাইল ও ফোল্ডার তৈরি হয় যেগুলো মেশিন-নির্ভর, আবার জেনারেট করা যায়, অথবা সংবেদনশীল (যেমন `.env`)। এগুলো Git-এ পুশ করলে রিপোজিটরি ভারী ও অনিরাপদ হয়ে যায়।

#### বিভাগ-ভিত্তিক ব্যাখ্যা

- **`node_modules/`** (Line 2): ইন্সটল করা সব npm/bun প্যাকেজ থাকে। `package.json` ও `bun.lock` থেকে এগুলো যেকোনো সময় পুনরায় ইন্সটল করা যায়, তাই Git-এ রাখা হয় না।
- **`dist/`, `build/`, `out/`, `*.tsbuildinfo`** (Lines 5–8): TypeScript কম্পাইল করলে তৈরি হওয়া JavaScript আউটপুট ও build cache ফাইল।
- **`.env`, `.env.local`, `.env.*.local`** (Lines 11–13): API key, database password ও local port-এর মতো গোপন কনফিগারেশন থাকে, তাই নিরাপত্তার জন্য কখনোই Git-এ রাখা হয় না (শুধু `.env.example` রাখা হয়)।
- **`logs/`, `*.log`, `npm-debug.log*`, `yarn-debug.log*`, `yarn-error.log*`, `pnpm-debug.log*`** (Lines 16–21): runtime ও package manager-এর debug log ফাইল।
- **`coverage/`, `.nyc_output/`** (Lines 24–25): test runner চালানোর পর তৈরি হওয়া test coverage রিপোর্ট।
- **`.cache/`, `tmp/`, `temp/`** (Lines 28–30): অস্থায়ী ও cache ফোল্ডার।
- **`.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`, `*.swp`, `*.swo`, `*~`** (Lines 33–39): macOS/Windows-এর সিস্টেম ফাইল এবং VS Code, WebStorm বা Vim-এর ব্যক্তিগত editor কনফিগারেশন ও swap ফাইল।
