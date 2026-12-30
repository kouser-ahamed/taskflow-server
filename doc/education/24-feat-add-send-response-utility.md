# Commit: `feat: add reusable sendResponse utility`

## Part 1: English Version

This document explains creating the reusable `sendResponse` utility in `src/utils/sendResponse.ts` to standardize JSON API responses across all controllers and middlewares.

---

### Summary of Changes

1. **`src/utils/sendResponse.ts`**: Added a generic `TResponse<T>` type and `sendResponse<T>(res, data)` helper function to send consistent JSON responses (`success`, `message`, optional `data`, and optional `error`) with the given HTTP `statusCode`.

---

### 1. `src/utils/sendResponse.ts` — Standardized API Response Helper

#### File Purpose

Instead of repeating `res.status(...).json({ success, message, data, error })` in every controller and middleware, `sendResponse` provides one shared helper that enforces a consistent response shape across the entire API.

#### Full Code

```ts
import type { Response } from "express"

type TResponse<T> = {
	statusCode: number
	success: boolean
	message: string
	data?: T
	// biome-ignore lint: can be any type, as it can be an object or a string
	error?: any
}

export const sendResponse = <T>(res: Response, data: TResponse<T>) => {
	res.status(data.statusCode).json({
		success: data.success,
		message: data.message,
		data: data.data,
		error: data.error,
	})
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { Response } from "express"`)**: Type-only import of Express's `Response` type (capital `R` is required so TypeScript does not fall back to the global Fetch API `Response`).
- **Lines 3–10 (`type TResponse<T> = { ... }`)**: Generic TypeScript type describing the response payload:
  - **Line 4 (`statusCode: number`)**: HTTP status code (e.g., `200`, `201`, `400`, `404`, `409`).
  - **Line 5 (`success: boolean`)**: Indicates whether the request succeeded (`true`) or failed (`false`).
  - **Line 6 (`message: string`)**: Human-readable status message.
  - **Line 7 (`data?: T`)**: Optional payload typed with generic `<T>` (e.g., a `User`, `User[]`, etc.).
  - **Lines 8–9 (`error?: any`)**: Optional error details (string, flattened Zod error, etc.), with a `// biome-ignore lint:` comment explaining why `any` is allowed here.
- **Lines 12–19 (`export const sendResponse = <T>(res: Response, data: TResponse<T>) => { ... }`)**:
  - **Line 12**: Generic helper function accepting Express `res` and `data: TResponse<T>`.
  - **Lines 13–18 (`res.status(data.statusCode).json({ ... })`)**: Sets the HTTP status code and sends the standardized JSON object.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে প্রজেক্টের সব কন্ট্রোলার ও মিডলওয়্যার থেকে একই ফরম্যাটে JSON রেসপন্স পাঠানোর জন্য `src/utils/sendResponse.ts` তৈরি করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/utils/sendResponse.ts`**: জেনেরিক `TResponse<T>` টাইপ এবং `sendResponse<T>(res, data)` হেল্পার ফাংশন তৈরি করা হয়েছে, যা নির্দিষ্ট `statusCode`-সহ একই ধরনের JSON রেসপন্স (`success`, `message`, ঐচ্ছিক `data`, এবং ঐচ্ছিক `error`) পাঠায়।

---

### ১. `src/utils/sendResponse.ts` — Standardized API Response Helper

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

প্রতিটি কন্ট্রোলার ও মিডলওয়্যারে বারবার `res.status(...).json({ success, message, data, error })` না লিখে একটি কেন্দ্রীয় হেল্পার ফাংশন (`sendResponse`) রাখলে পুরো API-এর রেসপন্স ফরম্যাট একরকম থাকে এবং কোড পরিষ্কার হয়।

#### সম্পূর্ণ কোড

```ts
import type { Response } from "express"

type TResponse<T> = {
	statusCode: number
	success: boolean
	message: string
	data?: T
	// biome-ignore lint: can be any type, as it can be an object or a string
	error?: any
}

export const sendResponse = <T>(res: Response, data: TResponse<T>) => {
	res.status(data.statusCode).json({
		success: data.success,
		message: data.message,
		data: data.data,
		error: data.error,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { Response } from "express"`)**: Express-এর `Response` টাইপ ইম্পোর্ট করা হয়েছে (বড় হাতের `R` জরুরি, নাহলে TypeScript ব্রাউজারের Fetch API `Response` ধরে নেয়)।
- **Lines 3–10 (`type TResponse<T> = { ... }`)**: জেনেরিক TypeScript টাইপ যা রেসপন্সের কাঠামো নির্ধারণ করে:
  - **Line 4 (`statusCode: number`)**: HTTP স্ট্যাটাস কোড (যেমন `200`, `201`, `400`, `404`, `409`)।
  - **Line 5 (`success: boolean`)**: রিকোয়েস্ট সফল (`true`) নাকি ব্যর্থ (`false`) তা বোঝায়।
  - **Line 6 (`message: string`)**: স্পষ্ট রেসপন্স মেসেজ।
  - **Line 7 (`data?: T`)**: ঐচ্ছিক ডেটা, যা জেনেরিক `<T>` দিয়ে যেকোনো টাইপ (`User`, `User[]` ইত্যাদি) গ্রহণ করে।
  - **Lines 8–9 (`error?: any`)**: ঐচ্ছিক এরর তথ্য (অবজেক্ট বা স্ট্রিং হতে পারে), এবং `biome-ignore` কমেন্ট দিয়ে এখানে `any` ব্যবহারের কারণ জানানো হয়েছে।
- **Lines 12–19 (`export const sendResponse = <T>(res: Response, data: TResponse<T>) => { ... }`)**:
  - **Line 12**: জেনেরিক হেল্পার ফাংশন, যা Express `res` ও `data: TResponse<T>` নেয়।
  - **Lines 13–18 (`res.status(data.statusCode).json({ ... })`)**: `data.statusCode` সেট করে নির্ধারিত JSON অবজেক্ট ক্লায়েন্টকে পাঠায়।
