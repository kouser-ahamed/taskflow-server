# Commit: `feat: extract dynamic status code and check headersSent in globalErrorHandler`

## Part 1: English Version

This document explains enhancing `src/errors/globalErrorHandler.ts` with a `getStatusCode` helper, checking `res.headersSent`, and extracting the error `message` safely.

---

### Summary of Changes

1. **`src/errors/globalErrorHandler.ts`**:
   - Added `getStatusCode(error)` to extract a valid `4xx` or `5xx` HTTP status code from `error.status` or `error.statusCode` (defaulting to `500`).
   - Added `if (res.headersSent)` guard to delegate to Express's default error handler via `next(err)` if headers were already sent.
   - Extracted `message` from `Error` instances (falling back to `"Internal Server Error"`) and sent the JSON response with `res.status(statusCode).json(...)`.

---

### 1. `src/errors/globalErrorHandler.ts` — Enhanced Global Error Handler

#### File Purpose

Instead of hardcoding `500` and `"Internal Server Error"` for every error, this update reads `status` / `statusCode` from HTTP errors (e.g., malformed JSON body-parser `400` errors or custom errors), prevents "Cannot set headers after they are sent" crashes, and surfaces real error messages.

#### Full Code

```ts
import type { NextFunction, Request, Response } from "express"

const getStatusCode = (error: unknown): number => {
	if (typeof error === "object" && error !== null) {
		const raw =
			("status" in error && typeof error.status === "number"
				? error.status
				: undefined) ??
			("statusCode" in error && typeof error.statusCode === "number"
				? error.statusCode
				: undefined)
		if (raw && raw >= 400 && raw < 600) {
			return raw
		}
	}
	return 500
}

export const globalErrorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (res.headersSent) {
		next(err)
		return
	}

	const statusCode = getStatusCode(err)
	const message =
		err instanceof Error && err.message ? err.message : "Internal Server Error"

	res.status(statusCode).json({
		success: false,
		message,
	})
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Type-only import for Express middleware types.
- **Lines 3–17 (`getStatusCode`)**:
  - **Line 4 (`if (typeof error === "object" && error !== null) {`)**: Safely narrows `unknown` to a non-null object before checking properties.
  - **Lines 5–11 (`const raw = ... ?? ...`)**: Checks if `error` has a numeric `status` (used by Express/body-parser, e.g., `400` on invalid JSON) or `statusCode` (used by custom app errors), returning `undefined` if neither is a number.
  - **Lines 12–14 (`if (raw && raw >= 400 && raw < 600)`)**: Validates that `raw` is a real HTTP error status (`400–599`) before returning it.
  - **Line 16 (`return 500`)**: Falls back to `500` if no valid error status was found.
- **Lines 19–24 (`globalErrorHandler`)**: Express 4-parameter error handler (`err`, `_req`, `res`, `next`).
- **Lines 25–28 (`if (res.headersSent) { next(err); return }`)**: If a response has already started streaming/sending, delegates to Express's built-in handler via `next(err)` and returns early to avoid crashing.
- **Line 30 (`const statusCode = getStatusCode(err)`)**: Resolves the HTTP status code.
- **Lines 31–32 (`const message = err instanceof Error && err.message ? err.message : "Internal Server Error"`)**: Uses `err.message` when `err` is an `Error` with a non-empty message; otherwise falls back to `"Internal Server Error"`.
- **Lines 34–37 (`res.status(statusCode).json({ success: false, message })`)**: Sends the JSON error response.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/errors/globalErrorHandler.ts`-এ `getStatusCode` হেল্পার যোগ করা, `res.headersSent` চেক করা এবং নিরাপদে এরর `message` বের করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/errors/globalErrorHandler.ts`**:
   - `error.status` বা `error.statusCode` থেকে বৈধ `4xx` / `5xx` HTTP status কোড বের করার জন্য `getStatusCode(error)` যোগ করা হয়েছে (না থাকলে `500`)।
   - হেডার আগেই পাঠানো হয়ে থাকলে Express-এর ডিফল্ট হ্যান্ডলারের কাছে পাঠাতে `if (res.headersSent)` চেক যোগ করা হয়েছে।
   - `Error` অবজেক্ট থেকে আসল `message` বের করে (`"Internal Server Error"` ফলব্যাকসহ) `res.status(statusCode).json(...)` দিয়ে রেসপন্স পাঠানো হয়েছে।

---

### ১. `src/errors/globalErrorHandler.ts` — উন্নত Global Error Handler

#### কেন পরিবর্তন করা হয়েছে?

সব error-এ একভাবে `500` ও `"Internal Server Error"` না পাঠিয়ে, Express/body-parser-এর `400` বা কাস্টম error-এর আসল status code ও message দেখানোর জন্য এবং response আগেই পাঠানো শুরু হলে ক্র্যাশ এড়ানোর জন্য এই আপডেট করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import type { NextFunction, Request, Response } from "express"

const getStatusCode = (error: unknown): number => {
	if (typeof error === "object" && error !== null) {
		const raw =
			("status" in error && typeof error.status === "number"
				? error.status
				: undefined) ??
			("statusCode" in error && typeof error.statusCode === "number"
				? error.statusCode
				: undefined)
		if (raw && raw >= 400 && raw < 600) {
			return raw
		}
	}
	return 500
}

export const globalErrorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (res.headersSent) {
		next(err)
		return
	}

	const statusCode = getStatusCode(err)
	const message =
		err instanceof Error && err.message ? err.message : "Internal Server Error"

	res.status(statusCode).json({
		success: false,
		message,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Express-এর মিডলওয়্যার টাইপগুলোর type-only import।
- **Lines 3–17 (`getStatusCode`)**:
  - **Line 4 (`if (typeof error === "object" && error !== null) {`)**: প্রোপার্টি চেক করার আগে `unknown` টাইপের `error` যে `null` নয় এমন একটি অবজেক্ট, তা নিশ্চিত করে।
  - **Lines 5–11 (`const raw = ... ?? ...`)**: `error`-এ সংখ্যাসূচক `status` (যেমন invalid JSON-এ Express `400` দেয়) অথবা `statusCode` আছে কিনা দেখে নেয়; না থাকলে `undefined` ধরে।
  - **Lines 12–14 (`if (raw && raw >= 400 && raw < 600)`)**: `raw` বৈধ HTTP error কোড (`400–599`) হলে সেটিই রিটার্ন করে।
  - **Line 16 (`return 500`)**: বৈধ কোনো status কোড না পেলে ডিফল্ট `500` রিটার্ন করে।
- **Lines 19–24 (`globalErrorHandler`)**: Express-এর ৪-প্যারামিটার এরর হ্যান্ডলার (`err`, `_req`, `res`, `next`)।
- **Lines 25–28 (`if (res.headersSent) { next(err); return }`)**: রেসপন্স হেডার আগেই পাঠানো হয়ে থাকলে `next(err)` দিয়ে Express-এর ডিফল্ট হ্যান্ডলারে পাঠায় এবং `return` করে, যাতে "Cannot set headers after they are sent" এরর না হয়।
- **Line 30 (`const statusCode = getStatusCode(err)`)**: HTTP status কোড নির্ধারণ করে।
- **Lines 31–32 (`const message = err instanceof Error && err.message ? err.message : "Internal Server Error"`)**: `err` যদি `Error` হয় এবং তাতে `message` থাকে তবে সেটি নেয়, নাহলে `"Internal Server Error"` ব্যবহার করে।
- **Lines 34–37 (`res.status(statusCode).json({ success: false, message })`)**: চূড়ান্ত JSON এরর রেসপন্স পাঠায়।
