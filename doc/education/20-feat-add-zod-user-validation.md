# Commit: `feat: add Zod validation for user creation`

## Part 1: English Version

This document explains installing `zod`, creating `CreateUserSchema` in `src/modules/user/user.validation.ts`, validating `req.body` inside `createUser` in `src/modules/user/user.controller.ts`, and updating `README.md`.

---

### Summary of Changes

1. **`src/modules/user/user.validation.ts`**: Defined `CreateUserSchema` using Zod v4 to validate and sanitize (`trim`, `toLowerCase`) user creation payloads, and exported the inferred `UserInput` type.
2. **`src/modules/user/user.controller.ts`**: Updated `createUser` to validate `req.body` with `CreateUserSchema.safeParse(req.body)`, return `400 Bad Request` with `z.flattenError` on invalid input, and pass sanitized `parsed.data` to `userService.createUser`.
3. **`package.json`, `bun.lock`, `README.md`**: Installed `zod` (`^4.6.7`) and updated `README.md` Step ২ with `zod`.

---

### 1. `src/modules/user/user.validation.ts` — User Input Validation Schema

#### File Purpose

Validates incoming JSON payloads before they reach the service or database layers, ensuring invalid types, empty strings, invalid emails, or malformed phone numbers are rejected early with clear error details.

#### Full Code

```ts
import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z.string().trim().min(1).max(255),
	age: z.int().min(0),
	email: z.email().max(255).toLowerCase(),
	phone: z
		.string()
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export type UserInput = z.infer<typeof CreateUserSchema>
```

#### Line-by-Line Explanation

- **Line 1 (`import { z } from "zod"`)**: Imports the `z` schema builder from Zod.
- **Line 3 (`export const CreateUserSchema = z.object({`)**: Defines an object schema for creating a user.
- **Line 4 (`name: z.string().trim().min(1).max(255),`)**: Requires a string, trims leading/trailing whitespace, enforces at least 1 non-space character (`.min(1)`), and caps length at 255 characters.
- **Line 5 (`age: z.int().min(0),`)**: Requires an integer (`z.int()` in Zod v4) that is `0` or greater.
- **Line 6 (`email: z.email().max(255).toLowerCase(),`)**: Validates email format (`z.email()` in Zod v4), caps length at 255, and normalizes it to lowercase before saving.
- **Lines 7–12 (`phone: z.string().trim().max(15).regex(/^\+?[0-9]\d{1,14}$/).optional(),`)**:
  - Optional field (`.optional()`) matching the nullable `phone` column in PostgreSQL.
  - `.max(15)` ensures it fits within `varchar(15)`.
  - `.regex(/^\+?[0-9]\d{1,14}$/)` accepts both local numbers starting with `0` (e.g., `01712345678`) and international numbers prefixed with `+` (e.g., `+8801712345678`).
- **Line 15 (`export type UserInput = z.infer<typeof CreateUserSchema>`)**: Infers and exports the TypeScript type directly from `CreateUserSchema`.

---

### 2. `src/modules/user/user.controller.ts` — Validating Request Body in `createUser`

#### File Purpose

Integrates `CreateUserSchema` into the `createUser` controller so invalid payloads return `400 Bad Request` immediately and only clean, sanitized `parsed.data` is passed to `userService.createUser`.

#### Modified Code

```ts
import type { Request, Response } from "express"
import { z } from "zod"
import * as userService from "./user.service"
import { CreateUserSchema } from "./user.validation"

export const createUser = async (req: Request, res: Response) => {
	const parsed = CreateUserSchema.safeParse(req.body)
	if (!parsed.success) {
		res.status(400).json({
			success: false,
			message: parsed.error.issues[0]?.message ?? "Invalid input",
			error: z.flattenError(parsed.error),
		})
		return
	}
	const result = await userService.createUser(parsed.data)
```

#### Line-by-Line Explanation

- **Line 2 (`import { z } from "zod"`)**: Imports `z` to use `z.flattenError(...)`.
- **Line 4 (`import { CreateUserSchema } from "./user.validation"`)**: Imports the Zod schema for user creation.
- **Line 7 (`const parsed = CreateUserSchema.safeParse(req.body)`)**: Validates `req.body` without throwing an exception; returns `{ success: true, data }` or `{ success: false, error }`.
- **Lines 8–15 (`if (!parsed.success) { ... }`)**:
  - Sends HTTP `400 Bad Request`.
  - Line 11: Uses optional chaining (`issues[0]?.message`) with fallback `"Invalid input"` (satisfying `noUncheckedIndexedAccess`).
  - Line 12: Uses `z.flattenError(parsed.error)` (Zod v4 helper) to format field-level validation errors cleanly.
  - Line 14: Returns early so `userService.createUser` is not called on invalid data.
- **Line 16 (`const result = await userService.createUser(parsed.data)`)**: Passes the validated and sanitized `parsed.data` (trimmed strings, lowercased email) instead of raw `req.body`.

---

### 3. `package.json`, `bun.lock`, `README.md`

- **`package.json` & `bun.lock`**: Added `"zod": "^4.6.7"` to `dependencies`.
- **`README.md`**: Added `zod` to the `bun add ...` command under **Step ২**.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `zod` ইন্সটল করা, `src/modules/user/user.validation.ts`-এ `CreateUserSchema` তৈরি, `src/modules/user/user.controller.ts`-এর `createUser`-এ ইনপুট ভ্যালিডেশন যুক্ত করা এবং `README.md` আপডেট করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.validation.ts`**: Zod v4 ব্যবহার করে ইউজার তৈরির ডেটা ভ্যালিডেট ও স্যানিটাইজ (`trim`, `toLowerCase`) করার জন্য `CreateUserSchema` এবং ইনফার করা `UserInput` টাইপ তৈরি করা হয়েছে।
2. **`src/modules/user/user.controller.ts`**: `createUser`-এ `CreateUserSchema.safeParse(req.body)` দিয়ে ইনপুট চেক করা হয়েছে—ভুল ডেটা হলে `400 Bad Request` (`z.flattenError`-সহ) রিটার্ন করবে এবং সঠিক হলে স্যানিটাইজ করা `parsed.data` সার্ভিসে পাঠাবে।
3. **`package.json`, `bun.lock`, `README.md`**: `zod` (`^4.6.7`) ইন্সটল করা হয়েছে এবং `README.md`-এর Step ২ আপডেট করা হয়েছে।

---

### ১. `src/modules/user/user.validation.ts` — User Input Validation Schema

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

সার্ভিস বা ডাটাবেজ লেয়ারে ডেটা পৌঁছানোর আগেই ক্লায়েন্টের পাঠানো JSON ডেটা সঠিক কিনা (সঠিক টাইপ, খালি স্ট্রিং নয়, বৈধ ইমেইল ও ফোন নম্বর) তা যাচাই করে স্পষ্ট এরর মেসেজ দেওয়ার জন্য এই ভ্যালিডেশন স্কিমা তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z.string().trim().min(1).max(255),
	age: z.int().min(0),
	email: z.email().max(255).toLowerCase(),
	phone: z
		.string()
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export type UserInput = z.infer<typeof CreateUserSchema>
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { z } from "zod"`)**: Zod থেকে স্কিমা তৈরির মূল `z` অবজেক্ট ইম্পোর্ট করা হয়েছে।
- **Line 3 (`export const CreateUserSchema = z.object({`)**: ইউজার তৈরির অবজেক্ট স্কিমা ডিফাইন করা হয়েছে।
- **Line 4 (`name: z.string().trim().min(1).max(255),`)**: স্ট্রিং টাইপ হতে হবে, দুই পাশের অপ্রয়োজনীয় স্পেস `.trim()` করবে, কমপক্ষে ১টি অক্ষর থাকতে হবে (`.min(1)`) এবং সর্বোচ্চ ২৫৫ অক্ষর হবে।
- **Line 5 (`age: z.int().min(0),`)**: পূর্ণসংখ্যা (Zod v4-এ `z.int()`) হতে হবে এবং `0` বা তার বেশি হতে হবে।
- **Line 6 (`email: z.email().max(255).toLowerCase(),`)**: বৈধ ইমেইল ফরম্যাট চেক করে (Zod v4-এ `z.email()`), সর্বোচ্চ ২৫৫ অক্ষর সীমা রাখে এবং ডাটাবেজে সেভের আগে অটোমেটিক `.toLowerCase()` করে নেয়।
- **Lines 7–12 (`phone: z.string().trim().max(15).regex(/^\+?[0-9]\d{1,14}$/).optional(),`)**:
  - `.optional()`: ডাটাবেজে `phone` nullable হওয়ায় এটি ঐচ্ছিক রাখা হয়েছে।
  - `.max(15)`: ডাটাবেজের `varchar(15)` সীমার ভেতরে রাখে।
  - `.regex(/^\+?[0-9]\d{1,14}$/)`: `0` দিয়ে শুরু হওয়া লোকাল নম্বর (যেমন `01712345678`) এবং `+` দিয়ে শুরু হওয়া আন্তর্জাতিক নম্বর (যেমন `+8801712345678`)—দুটোই গ্রহণ করে।
- **Line 15 (`export type UserInput = z.infer<typeof CreateUserSchema>`)**: `CreateUserSchema` থেকে স্বয়ংক্রিয়ভাবে TypeScript টাইপ ইনফার করে এক্সপোর্ট করে।

---

### ২. `src/modules/user/user.controller.ts` — `createUser`-এ Request Body ভ্যালিডেশন

#### কেন পরিবর্তন করা হয়েছে?

`createUser` কন্ট্রোলারে `CreateUserSchema` যুক্ত করা হয়েছে যাতে ভুল ইনপুট এলেই সাথে সাথে `400 Bad Request` পাঠানো যায় এবং শুধু ভ্যালিডেট ও স্যানিটাইজ করা `parsed.data` সার্ভিসে যায়।

#### পরিবর্তিত কোড

```ts
import type { Request, Response } from "express"
import { z } from "zod"
import * as userService from "./user.service"
import { CreateUserSchema } from "./user.validation"

export const createUser = async (req: Request, res: Response) => {
	const parsed = CreateUserSchema.safeParse(req.body)
	if (!parsed.success) {
		res.status(400).json({
			success: false,
			message: parsed.error.issues[0]?.message ?? "Invalid input",
			error: z.flattenError(parsed.error),
		})
		return
	}
	const result = await userService.createUser(parsed.data)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 2 (`import { z } from "zod"`)**: `z.flattenError(...)` ব্যবহার করার জন্য `z` ইম্পোর্ট করা হয়েছে।
- **Line 4 (`import { CreateUserSchema } from "./user.validation"`)**: ইউজার তৈরির Zod স্কিমা ইম্পোর্ট করা হয়েছে।
- **Line 7 (`const parsed = CreateUserSchema.safeParse(req.body)`)**: Exception থ্রো না করেই `req.body` যাচাই করে; সফল হলে `{ success: true, data }` এবং ব্যর্থ হলে `{ success: false, error }` রিটার্ন করে।
- **Lines 8–15 (`if (!parsed.success) { ... }`)**:
  - `400 Bad Request` স্ট্যাটাস পাঠায়।
  - Line 11: `issues[0]?.message` (optional chaining) ব্যবহার করে প্রথম এরর মেসেজ নেয়, না থাকলে `"Invalid input"` দেখায়।
  - Line 12: `z.flattenError(parsed.error)` ব্যবহার করে প্রতিটি ফিল্ডের validation error সুন্দর ফরম্যাটে দেখায়।
  - Line 14: early `return` করে যাতে ভুল ডেটা সার্ভিসে না যায়।
- **Line 16 (`const result = await userService.createUser(parsed.data)`)**: সরাসরি `req.body`-র বদলে ভ্যালিডেট ও স্যানিটাইজ করা `parsed.data` সার্ভিসে পাঠায়।

---

### ৩. `package.json`, `bun.lock`, `README.md`

- **`package.json` ও `bun.lock`**: `dependencies`-এ `"zod": "^4.6.7"` যুক্ত হয়েছে।
- **`README.md`**: **Step ২**-এর `bun add ...` কমান্ডে `zod` যোগ করা হয়েছে।
