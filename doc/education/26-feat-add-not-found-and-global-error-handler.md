# Commit: `feat: add 404 Not Found and global error handler middleware`

## Part 1: English Version

This document explains creating `globalErrorHandler` in `src/errors/globalErrorHandler.ts` and adding both the 404 Not Found middleware and `globalErrorHandler` in `src/app.ts`.

---

### Summary of Changes

1. **`src/errors/globalErrorHandler.ts`**: Created the Express 4-parameter global error-handling middleware using `sendResponse` to return a standardized `500 Internal Server Error` JSON response.
2. **`src/app.ts`**: Added the 404 Not Found middleware (after all routes) using `sendResponse` and mounted `globalErrorHandler` at the bottom of the middleware stack.

---

### 1. `src/errors/globalErrorHandler.ts` — Global Error Handler Middleware

#### File Purpose

Catches any unhandled errors thrown or passed via `next(err)` in Express routes/middlewares and returns a clean, consistent `500` JSON response instead of Express's default HTML error page.

#### Full Code

```ts
import type { NextFunction, Request, Response } from "express"
import { sendResponse } from "../utils/sendResponse"

export const globalErrorHandler = (
	_err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	sendResponse(res, {
		statusCode: 500,
		success: false,
		message: "Internal Server Error",
	})
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Type-only import of Express's middleware parameter types.
- **Line 2 (`import { sendResponse } from "../utils/sendResponse"`)**: Imports the reusable `sendResponse` helper so the error response matches the rest of the API.
- **Lines 4–9 (`export const globalErrorHandler = (_err: unknown, _req: Request, res: Response, _next: NextFunction) => {`)**:
  - Express requires **all 4 parameters** (`err, req, res, next`) to identify a middleware as an error handler.
  - `_err`, `_req`, and `_next` have leading underscores so Biome/TypeScript do not warn about unused parameters.
- **Lines 10–14 (`sendResponse(res, { statusCode: 500, success: false, message: "Internal Server Error" })`)**: Sends HTTP `500` with `{ success: false, message: "Internal Server Error" }`.

---

### 2. `src/app.ts` — 404 Not Found & Global Error Middleware

#### File Purpose

Handles requests to unknown routes (`404`) and catches any unexpected runtime errors (`500`) in the correct Express middleware order (routes → 404 → global error handler).

#### Full Code

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { globalErrorHandler } from "./errors/globalErrorHandler"
import { userRoutes } from "./modules/user/user.routes"
import { sendResponse } from "./utils/sendResponse"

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

app.use("/api/users", userRoutes)

// Not Found Middleware
app.use((_req: Request, res: Response) => {
	sendResponse(res, {
		statusCode: 404,
		success: false,
		message: "Route not found",
	})
})

app.use(globalErrorHandler)
```

#### Line-by-Line Explanation

- **Line 4 (`import { globalErrorHandler } from "./errors/globalErrorHandler"`)**: Imports the global error-handling middleware.
- **Line 6 (`import { sendResponse } from "./utils/sendResponse"`)**: Imports `sendResponse` for the 404 handler.
- **Lines 30–37 (`app.use((_req: Request, res: Response) => { ... })`)**: Placed **after** `/` and `/api/users` so any unmatched route falls through here and returns `404` with `{ success: false, message: "Route not found" }`.
- **Line 39 (`app.use(globalErrorHandler)`)**: Mounted at the **very end** so Express forwards any thrown/async errors from routes or middlewares to `globalErrorHandler`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/errors/globalErrorHandler.ts`-এ গ্লোবাল এরর হ্যান্ডলার তৈরি করা এবং `src/app.ts`-এ ৪0৪ Not Found মিডলওয়্যার ও `globalErrorHandler` যুক্ত করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/errors/globalErrorHandler.ts`**: Express-এর ৪-প্যারামিটারযুক্ত গ্লোবাল এরর-হ্যান্ডলিং মিডলওয়্যার তৈরি করা হয়েছে, যা `sendResponse` ব্যবহার করে `500 Internal Server Error` JSON রেসপন্স পাঠায়।
2. **`src/app.ts`**: সব রাউটের পরে `sendResponse` দিয়ে 404 Not Found মিডলওয়্যার এবং একদম নিচে `globalErrorHandler` যুক্ত করা হয়েছে।

---

### ১. `src/errors/globalErrorHandler.ts` — Global Error Handler Middleware

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

অ্যাপের যেকোনো রাউট বা মিডলওয়্যারে অপ্রত্যাশিত error ঘটলে Express-এর ডিফল্ট HTML এরর পেজের বদলে API-র নিজস্ব ফরম্যাটে `500` JSON রেসপন্স পাঠানোর জন্য এই গ্লোবাল এরর হ্যান্ডলার তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import type { NextFunction, Request, Response } from "express"
import { sendResponse } from "../utils/sendResponse"

export const globalErrorHandler = (
	_err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	sendResponse(res, {
		statusCode: 500,
		success: false,
		message: "Internal Server Error",
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Express মিডলওয়্যারের প্যারামিটারগুলোর জন্য type-only import।
- **Line 2 (`import { sendResponse } from "../utils/sendResponse"`)**: সব জায়গায় একই এরর রেসপন্স ফরম্যাট বজায় রাখতে `sendResponse` ইম্পোর্ট করা হয়েছে।
- **Lines 4–9 (`export const globalErrorHandler = (_err: unknown, _req: Request, res: Response, _next: NextFunction) => {`)**:
  - Express-এ কোনো ফাংশনকে এরর হ্যান্ডলার হিসেবে চেনার জন্য **অবশ্যই ৪টি প্যারামিটার** (`err, req, res, next`) থাকতে হয়।
  - `_err`, `_req`, এবং `_next` ব্যবহৃত না হওয়ায় Biome/TypeScript warning এড়াতে সামনে `_` দেওয়া হয়েছে।
- **Lines 10–14 (`sendResponse(res, { statusCode: 500, success: false, message: "Internal Server Error" })`)**: `500` স্ট্যাটাসসহ `{ success: false, message: "Internal Server Error" }` পাঠায়।

---

### ২. `src/app.ts` — 404 Not Found ও Global Error Middleware

#### কেন এই পরিবর্তনগুলো করা হয়েছে?

অজানা URL-এ রিকোয়েস্ট এলে `404` দেখানো এবং যেকোনো অনাকাঙ্ক্ষিত রানটাইম এরর `500` হিসেবে ধরার জন্য সঠিক ক্রমে (routes → 404 → global error handler) মিডলওয়্যারগুলো সাজানো হয়েছে।

#### সম্পূর্ণ কোড

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { globalErrorHandler } from "./errors/globalErrorHandler"
import { userRoutes } from "./modules/user/user.routes"
import { sendResponse } from "./utils/sendResponse"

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

app.use("/api/users", userRoutes)

// Not Found Middleware
app.use((_req: Request, res: Response) => {
	sendResponse(res, {
		statusCode: 404,
		success: false,
		message: "Route not found",
	})
})

app.use(globalErrorHandler)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 4 (`import { globalErrorHandler } from "./errors/globalErrorHandler"`)**: গ্লোবাল এরর হ্যান্ডলার মিডলওয়্যার ইম্পোর্ট করা হয়েছে।
- **Line 6 (`import { sendResponse } from "./utils/sendResponse"`)**: 404 রেসপন্স পাঠানোর জন্য `sendResponse` ইম্পোর্ট করা হয়েছে।
- **Lines 30–37 (`app.use((_req: Request, res: Response) => { ... })`)**: `/` ও `/api/users` রাউটের **পরে** বসানো হয়েছে, যাতে কোনো রিকোয়েস্ট উপরের রাউটগুলোতে না মিললে `404` (`"Route not found"`) রিটার্ন করে।
- **Line 39 (`app.use(globalErrorHandler)`)**: একদম **শেষে** বসানো হয়েছে, যাতে যেকোনো রাউট বা মিডলওয়্যারে error হলে Express সেটি এখানে পাঠিয়ে দেয়।
