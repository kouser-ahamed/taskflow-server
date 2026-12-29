# Commit: `feat: add Zod validation for user update (PATCH)`

## Part 1: English Version

This document explains adding `UpdateUserSchema` (using Zod v4's `exactPartial()` and `.refine()`) and `UpdateUserInputType` in `src/modules/user/user.validation.ts`, typing `updateUser` in `src/modules/user/user.service.ts`, and mounting `validateRequest(UpdateUserSchema)` on `PATCH /:id` in `src/modules/user/user.routes.ts`.

---

### Summary of Changes

1. **`src/modules/user/user.validation.ts`**: Added `UpdateUserSchema` using `CreateUserSchema.exactPartial().refine(...)` to allow partial updates without `| undefined` values while rejecting empty `{}` payloads, and exported `UpdateUserInputType`.
2. **`src/modules/user/user.service.ts`**: Removed unused `NewUser` import and updated `updateUser` to accept `UpdateUserInputType`.
3. **`src/modules/user/user.routes.ts`**: Imported `UpdateUserSchema` and attached `validateRequest(UpdateUserSchema)` before `userController.updateUser` on `PATCH /:id`.

---

### 1. `src/modules/user/user.validation.ts` — `UpdateUserSchema` & `UpdateUserInputType`

#### File Purpose

Ensures `PATCH /api/users/:id` requests validate every provided field with the same rules as `CreateUserSchema`, forbid empty `{}` payloads, and stay compatible with TypeScript's `exactOptionalPropertyTypes: true`.

#### Modified Code

```ts
export const UpdateUserSchema = CreateUserSchema.exactPartial().refine(
	(data) => Object.keys(data).length > 0,
	{ message: "At least one field must be provided for update" },
)

export type CreateUserInputType = z.infer<typeof CreateUserSchema>

export type UpdateUserInputType = z.infer<typeof UpdateUserSchema>
```

#### Line-by-Line Explanation

- **Line 22 (`export const UpdateUserSchema = CreateUserSchema.exactPartial().refine(`)**:
  - `.exactPartial()` (Zod v4): Makes every field optional **without** adding `| undefined` to the inferred type, matching `tsconfig.json`'s `exactOptionalPropertyTypes: true` and `Partial<NewUser>` in `user.repository.ts`.
  - `.refine(...)`: Adds a custom object-level validation rule.
- **Line 23 (`(data) => Object.keys(data).length > 0,`)**: Ensures at least one valid field is present in the parsed object (rejects `{}`).
- **Line 24 (`{ message: "At least one field must be provided for update" },`)**: Custom error message returned in `formErrors` when `{}` is sent.
- **Line 29 (`export type UpdateUserInputType = z.infer<typeof UpdateUserSchema>`)**: Exports the inferred TypeScript type for partial user updates.

---

### 2. `src/modules/user/user.service.ts` — Typing `updateUser`

#### File Purpose

Connects `updateUser` in the service layer to `UpdateUserInputType` so it matches the validated payload produced by `validateRequest(UpdateUserSchema)`.

#### Modified Code

```ts
import * as UserRepository from "./user.repository"
import type {
	CreateUserInputType,
	UpdateUserInputType,
} from "./user.validation"
...
export const updateUser = async (id: number, payload: UpdateUserInputType) => {
```

#### Line-by-Line Explanation

- **Lines 1–5**: Removed the now-unused `NewUser` import and imported `UpdateUserInputType` as a type-only import.
- **Line 32 (`export const updateUser = async (id: number, payload: UpdateUserInputType) => {`)**: Types `payload` with `UpdateUserInputType`, which is directly assignable to `Partial<NewUser>` in `UserRepository.updateUser`.

---

### 3. `src/modules/user/user.routes.ts` — Middleware on `PATCH /:id`

#### File Purpose

Runs `validateRequest(UpdateUserSchema)` before `userController.updateUser` on every `PATCH /api/users/:id` request.

#### Full Code

```ts
import { Router } from "express"
import { validateRequest } from "../../middlewares/validateRequest"
import * as userController from "./user.controller"
import { CreateUserSchema, UpdateUserSchema } from "./user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch(
	"/:id",
	validateRequest(UpdateUserSchema),
	userController.updateUser,
)
userRoutes.delete("/:id", userController.deleteUser)
```

#### Line-by-Line Explanation

- **Line 4 (`import { CreateUserSchema, UpdateUserSchema } from "./user.validation"`)**: Imports `UpdateUserSchema` alongside `CreateUserSchema`.
- **Lines 15–19 (`userRoutes.patch("/:id", validateRequest(UpdateUserSchema), userController.updateUser)`)**: Validates and sanitizes `req.body` before `userController.updateUser` runs.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.validation.ts`-এ `UpdateUserSchema` (`exactPartial()` ও `.refine()` ব্যবহার করে) ও `UpdateUserInputType` তৈরি, `src/modules/user/user.service.ts`-এ `updateUser` টাইপ আপডেট এবং `src/modules/user/user.routes.ts`-এর `PATCH /:id` রাউটে `validateRequest(UpdateUserSchema)` যুক্ত করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.validation.ts`**: `CreateUserSchema.exactPartial().refine(...)` ব্যবহার করে `UpdateUserSchema` এবং `UpdateUserInputType` তৈরি করা হয়েছে, যাতে সব ফিল্ড optional থাকে, `| undefined` না আসে এবং খালি `{}` পাঠালে তা রিজেক্ট হয়।
2. **`src/modules/user/user.service.ts`**: অব্যবহৃত `NewUser` ইম্পোর্ট সরিয়ে `updateUser`-এর প্যারামিটারে `UpdateUserInputType` ব্যবহার করা হয়েছে।
3. **`src/modules/user/user.routes.ts`**: `UpdateUserSchema` ইম্পোর্ট করে `PATCH /:id` রাউটে `userController.updateUser`-এর আগে `validateRequest(UpdateUserSchema)` যুক্ত করা হয়েছে।

---

### ১. `src/modules/user/user.validation.ts` — `UpdateUserSchema` ও `UpdateUserInputType`

#### কেন এই অংশটি তৈরি করা হয়েছে?

`PATCH /api/users/:id`-এ আসা আংশিক (partial) আপডেট ডেটা যেন `CreateUserSchema`-র মতোই ভ্যালিডেট হয়, খালি `{}` পাঠালে এরর দেয় এবং `tsconfig.json`-এর `exactOptionalPropertyTypes: true`-এর সাথে মিলে যায়—সেজন্য এটি তৈরি করা হয়েছে।

#### পরিবর্তিত কোড

```ts
export const UpdateUserSchema = CreateUserSchema.exactPartial().refine(
	(data) => Object.keys(data).length > 0,
	{ message: "At least one field must be provided for update" },
)

export type CreateUserInputType = z.infer<typeof CreateUserSchema>

export type UpdateUserInputType = z.infer<typeof UpdateUserSchema>
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 22 (`export const UpdateUserSchema = CreateUserSchema.exactPartial().refine(`)**:
  - `.exactPartial()` (Zod v4): প্রতিটি ফিল্ডকে optional করে, তবে `.partial()`-এর মতো টাইপে `| undefined` যোগ করে না—ফলে `exactOptionalPropertyTypes: true` এবং `user.repository.ts`-এর `Partial<NewUser>`-এর সাথে সরাসরি মিলে যায়।
  - `.refine(...)`: পুরো অবজেক্টের ওপর কাস্টম শর্ত যোগ করে।
- **Line 23 (`(data) => Object.keys(data).length > 0,`)**: যাচাই করে যে অন্তত ১টি বৈধ ফিল্ড পাঠানো হয়েছে কিনা (খালি `{}` হলে `false` রিটার্ন করে)।
- **Line 24 (`{ message: "At least one field must be provided for update" },`)**: খালি `{}` পাঠালে `formErrors`-এ দেখানোর জন্য কাস্টম এরর মেসেজ।
- **Line 29 (`export type UpdateUserInputType = z.infer<typeof UpdateUserSchema>`)**: আংশিক আপডেটের জন্য ইনফার করা TypeScript টাইপ এক্সপোর্ট করে।

---

### ২. `src/modules/user/user.service.ts` — `updateUser` টাইপ আপডেট

#### কেন পরিবর্তন করা হয়েছে?

`validateRequest(UpdateUserSchema)` থেকে ভ্যালিডেট হয়ে আসা ডেটার সাথে মিল রাখতে সার্ভিসের `updateUser` ফাংশনে `UpdateUserInputType` ব্যবহার করা হয়েছে।

#### পরিবর্তিত কোড

```ts
import * as UserRepository from "./user.repository"
import type {
	CreateUserInputType,
	UpdateUserInputType,
} from "./user.validation"
...
export const updateUser = async (id: number, payload: UpdateUserInputType) => {
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 1–5**: অব্যবহৃত `NewUser` ইম্পোর্ট সরানো হয়েছে এবং `UpdateUserInputType` type-only import হিসেবে আনা হয়েছে।
- **Line 32 (`export const updateUser = async (id: number, payload: UpdateUserInputType) => {`)**: `payload`-এর টাইপ `UpdateUserInputType` করা হয়েছে, যা `UserRepository.updateUser`-এর `Partial<NewUser>`-এর সাথে সামঞ্জস্যপূর্ণ।

---

### ৩. `src/modules/user/user.routes.ts` — `PATCH /:id` রাউটে Middleware

#### কেন পরিবর্তন করা হয়েছে?

প্রতিটি `PATCH /api/users/:id` রিকোয়েস্টে `userController.updateUser` চলার আগেই `validateRequest(UpdateUserSchema)` চালানোর জন্য।

#### সম্পূর্ণ কোড

```ts
import { Router } from "express"
import { validateRequest } from "../../middlewares/validateRequest"
import * as userController from "./user.controller"
import { CreateUserSchema, UpdateUserSchema } from "./user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch(
	"/:id",
	validateRequest(UpdateUserSchema),
	userController.updateUser,
)
userRoutes.delete("/:id", userController.deleteUser)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 4 (`import { CreateUserSchema, UpdateUserSchema } from "./user.validation"`)**: `CreateUserSchema`-এর সাথে `UpdateUserSchema` ইম্পোর্ট করা হয়েছে।
- **Lines 15–19 (`userRoutes.patch("/:id", validateRequest(UpdateUserSchema), userController.updateUser)`)**: `userController.updateUser`-এ ঢোকার আগেই `req.body` ভ্যালিডেট ও স্যানিটাইজ করে।
