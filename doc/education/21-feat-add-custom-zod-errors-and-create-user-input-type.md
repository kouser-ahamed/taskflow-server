# Commit: `feat: add custom Zod error messages and CreateUserInputType`

## Part 1: English Version

This document explains adding custom Zod error messages and renaming `UserInput` to `CreateUserInputType` in `src/modules/user/user.validation.ts`, and using `CreateUserInputType` in `src/modules/user/user.service.ts`.

---

### Summary of Changes

1. **`src/modules/user/user.validation.ts`**:
   - Added custom `{ error: "..." }` messages to `name`, `age`, `email`, and `phone` in `CreateUserSchema`.
   - Renamed the exported inferred type from `UserInput` to `CreateUserInputType`.
2. **`src/modules/user/user.service.ts`**:
   - Imported `CreateUserInputType` as a type-only import from `./user.validation`.
   - Updated `createUser` parameter type from `NewUser` to `CreateUserInputType`.

---

### 1. `src/modules/user/user.validation.ts` — Custom Error Messages & `CreateUserInputType`

#### File Purpose

Improves API error responses by providing clear, human-readable validation messages for each field, and exports a descriptive type (`CreateUserInputType`) specifically for user creation payloads.

#### Full Code

```ts
import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z
		.string({ error: "Name must be text, 1-255 characters" })
		.trim()
		.min(1)
		.max(255),
	age: z.int({ error: "Age must be a non-negative integer" }).min(0),
	email: z
		.email({ error: "Email must be a valid email address" })
		.max(255)
		.toLowerCase(),
	phone: z
		.string({ error: "Phone must be a valid phone number" })
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export type CreateUserInputType = z.infer<typeof CreateUserSchema>
```

#### Line-by-Line Explanation

- **Lines 4–8 (`name`)**: Uses `{ error: "Name must be text, 1-255 characters" }` (Zod v4 unified `error` option) for `z.string()`, then trims and enforces length `1..255`.
- **Line 9 (`age`)**: Uses `{ error: "Age must be a non-negative integer" }` on `z.int()` and requires `>= 0`.
- **Lines 10–13 (`email`)**: Uses `{ error: "Email must be a valid email address" }` on `z.email()`, enforces max length `255`, and converts to lowercase.
- **Lines 14–19 (`phone`)**: Uses `{ error: "Phone must be a valid phone number" }`, trims whitespace, caps length at `15`, validates digits (supporting leading `0` or `+`), and marks it `.optional()`.
- **Line 22 (`export type CreateUserInputType = z.infer<typeof CreateUserSchema>`)**: Exports the inferred TypeScript type with a clear name (`CreateUserInputType`) matching `CreateUserSchema`.

---

### 2. `src/modules/user/user.service.ts` — Typing `createUser` with `CreateUserInputType`

#### File Purpose

Aligns `createUser` in the service layer directly with the Zod-validated `CreateUserInputType` returned by `user.controller.ts` while remaining compatible with `UserRepository.createUser(NewUser)`.

#### Modified Code

```ts
import type { NewUser } from "../../db/schema/users"
import * as UserRepository from "./user.repository"
import type { CreateUserInputType } from "./user.validation"
...
export const createUser = async (payload: CreateUserInputType) => {
```

#### Line-by-Line Explanation

- **Line 3 (`import type { CreateUserInputType } from "./user.validation"`)**: Type-only import so TypeScript checks types at compile time with zero runtime overhead.
- **Line 17 (`export const createUser = async (payload: CreateUserInputType) => {`)**: Ensures `createUser` accepts the exact sanitized shape produced by `CreateUserSchema.safeParse(req.body)`, which is assignable to `NewUser` in `UserRepository.createUser`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.validation.ts`-এ কাস্টম Zod error মেসেজ যোগ করা ও `UserInput`-এর নাম `CreateUserInputType` করা এবং `src/modules/user/user.service.ts`-এ `CreateUserInputType` ব্যবহার করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.validation.ts`**:
   - `CreateUserSchema`-এর `name`, `age`, `email`, এবং `phone` ফিল্ডে কাস্টম `{ error: "..." }` মেসেজ যোগ করা হয়েছে।
   - এক্সপোর্ট করা ইনফার্ড টাইপের নাম `UserInput` থেকে `CreateUserInputType` করা হয়েছে।
2. **`src/modules/user/user.service.ts`**:
   - `./user.validation` থেকে `import type { CreateUserInputType }` ইম্পোর্ট করা হয়েছে।
   - `createUser` ফাংশনের `payload` টাইপ `NewUser` থেকে `CreateUserInputType` করা হয়েছে।

---

### ১. `src/modules/user/user.validation.ts` — কাস্টম Error মেসেজ ও `CreateUserInputType`

#### কেন পরিবর্তন করা হয়েছে?

ডিফল্ট Zod এরর মেসেজের বদলে প্রতিটি ফিল্ডের জন্য স্পষ্ট ও ইউজার-বান্ধব এরর মেসেজ দেখানোর জন্য এবং `CreateUserSchema`-র সাথে সামঞ্জস্য রেখে আরও স্পষ্ট টাইপ নাম (`CreateUserInputType`) দেওয়ার জন্য এই আপডেট করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z
		.string({ error: "Name must be text, 1-255 characters" })
		.trim()
		.min(1)
		.max(255),
	age: z.int({ error: "Age must be a non-negative integer" }).min(0),
	email: z
		.email({ error: "Email must be a valid email address" })
		.max(255)
		.toLowerCase(),
	phone: z
		.string({ error: "Phone must be a valid phone number" })
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export type CreateUserInputType = z.infer<typeof CreateUserSchema>
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 4–8 (`name`)**: `z.string()`-এ `{ error: "Name must be text, 1-255 characters" }` (Zod v4-এর unified `error` অপশন) দেওয়া হয়েছে, এরপর `.trim()`, `.min(1)` এবং `.max(255)` যাচাই করে।
- **Line 9 (`age`)**: `z.int()`-এ `{ error: "Age must be a non-negative integer" }` এবং `.min(0)` সেট করা হয়েছে।
- **Lines 10–13 (`email`)**: `z.email()`-এ `{ error: "Email must be a valid email address" }`, সর্বোচ্চ ২৫৫ অক্ষর এবং `.toLowerCase()` দেওয়া হয়েছে।
- **Lines 14–19 (`phone`)**: `{ error: "Phone must be a valid phone number" }`সহ `.trim()`, `.max(15)`, `0` বা `+` দিয়ে শুরু হওয়া নম্বরের regex এবং `.optional()` রাখা হয়েছে।
- **Line 22 (`export type CreateUserInputType = z.infer<typeof CreateUserSchema>`)**: `CreateUserSchema` থেকে ইনফার করা টাইপটি `CreateUserInputType` নামে এক্সপোর্ট করা হয়েছে।

---

### ২. `src/modules/user/user.service.ts` — `createUser`-এ `CreateUserInputType` ব্যবহার

#### কেন পরিবর্তন করা হয়েছে?

কন্ট্রোলার (`user.controller.ts`) থেকে Zod-ভ্যালিডেটেড `parsed.data` সরাসরি সার্ভিসে আসে—তাই সার্ভিসের `createUser` প্যারামিটারেও `CreateUserInputType` ব্যবহার করলে ভ্যালিডেশন স্কিমা ও সার্ভিস লেয়ারের মধ্যে টাইপ-সামঞ্জস্য বজায় থাকে।

#### পরিবর্তিত কোড

```ts
import type { NewUser } from "../../db/schema/users"
import * as UserRepository from "./user.repository"
import type { CreateUserInputType } from "./user.validation"
...
export const createUser = async (payload: CreateUserInputType) => {
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 3 (`import type { CreateUserInputType } from "./user.validation"`)**: শুধু compile-time টাইপ চেকিংয়ের জন্য `import type` ব্যবহার করা হয়েছে (runtime-এ কোনো প্রভাব ফেলে না)।
- **Line 17 (`export const createUser = async (payload: CreateUserInputType) => {`)**: `createUser` এখন `CreateUserSchema` অনুযায়ী ভ্যালিডেট করা ইনপুট টাইপ গ্রহণ করে এবং `UserRepository.createUser(payload)`-এর `NewUser` টাইপের সাথেও পুরোপুরি মিলে যায়।
