# Commit: `refactor: extract reusable validateRequest Zod middleware`

## Part 1: English Version

This document explains creating the reusable `validateRequest` middleware in `src/middlewares/validateRequest.ts`, simplifying `createUser` in `src/modules/user/user.controller.ts`, and attaching `validateRequest(CreateUserSchema)` to `POST /` in `src/modules/user/user.routes.ts`.

---

### Summary of Changes

1. **`src/middlewares/validateRequest.ts`**: Created a reusable Express middleware factory (`validateRequest(schema)`) that validates `req.body` with any Zod schema (`safeParseAsync`), returns `400 Bad Request` on failure, replaces `req.body` with sanitized `result.data`, and calls `next()`.
2. **`src/modules/user/user.controller.ts`**: Removed inline Zod validation from `createUser`, keeping the controller focused purely on calling `userService.createUser(req.body)` and formatting the HTTP response.
3. **`src/modules/user/user.routes.ts`**: Mounted `validateRequest(CreateUserSchema)` before `userController.createUser` on `POST /`.

---

### 1. `src/middlewares/validateRequest.ts` — Reusable Zod Validation Middleware

#### File Purpose

Avoids repeating `schema.safeParse(...)` and `400` error formatting inside every controller. Any route in any module can reuse `validateRequest(schema)` as an Express middleware.

#### Full Code

```ts
import type { NextFunction, Request, Response } from "express"
import { z } from "zod"

export const validateRequest = (schema: z.ZodType) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const result = await schema.safeParseAsync(req.body)
		if (!result.success) {
			res.status(400).json({
				success: false,
				message: result.error.issues[0]?.message ?? "Invalid input",
				error: z.flattenError(result.error),
			})
			return
		}
		req.body = result.data
		next()
	}
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Type-only imports for Express middleware parameters (`NextFunction` is used to pass control to the next handler).
- **Line 2 (`import { z } from "zod"`)**: Imports `z` for `z.ZodType` and `z.flattenError`.
- **Line 4 (`export const validateRequest = (schema: z.ZodType) => {`)**: A higher-order function (middleware factory) accepting any Zod schema (`z.ZodType`) and returning an Express middleware.
- **Line 5 (`return async (req: Request, res: Response, next: NextFunction) => {`)**: Async Express middleware so it supports both synchronous and asynchronous Zod schemas.
- **Line 6 (`const result = await schema.safeParseAsync(req.body)`)**: Validates `req.body` asynchronously without throwing an exception.
- **Lines 7–14 (`if (!result.success) { ... }`)**:
  - Responds with HTTP `400 Bad Request`.
  - Line 10: Uses `result.error.issues[0]?.message ?? "Invalid input"` for the primary error message.
  - Line 11: Uses `z.flattenError(result.error)` to include field-level error details.
  - Line 13: Returns early so `next()` is never called when validation fails.
- **Line 15 (`req.body = result.data`)**: Replaces raw `req.body` with Zod's validated and sanitized `result.data` (trimmed strings, lowercased email, etc.).
- **Line 16 (`next()`)**: Passes control to the controller (`userController.createUser`).

---

### 2. `src/modules/user/user.controller.ts` — Simplified `createUser`

#### File Purpose

Removes `zod` and `CreateUserSchema` imports from the controller because validation now runs in the route middleware before `createUser` is invoked.

#### Modified Code

```ts
import type { Request, Response } from "express"
import * as userService from "./user.service"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)
	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}
```

#### Line-by-Line Explanation

- **Lines 1–2**: Only imports Express types and `userService`—no validation dependencies remain in the controller.
- **Line 5 (`const result = await userService.createUser(req.body)`)**: Receives `req.body` already validated and sanitized by `validateRequest(CreateUserSchema)`.

---

### 3. `src/modules/user/user.routes.ts` — Attaching Middleware to Route

#### File Purpose

Executes `validateRequest(CreateUserSchema)` in the middleware pipeline before `userController.createUser` runs.

#### Full Code

```ts
import { Router } from "express"
import { validateRequest } from "../../middlewares/validateRequest"
import * as userController from "./user.controller"
import { CreateUserSchema } from "./user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### Line-by-Line Explanation

- **Line 2 (`import { validateRequest } from "../../middlewares/validateRequest"`)**: Imports the reusable validation middleware.
- **Line 4 (`import { CreateUserSchema } from "./user.validation"`)**: Imports the Zod schema for creating a user.
- **Lines 8–12 (`userRoutes.post("/", validateRequest(CreateUserSchema), userController.createUser)`)**: Runs `validateRequest(CreateUserSchema)` first on every `POST /api/users` request; only valid requests proceed to `userController.createUser`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/middlewares/validateRequest.ts`-এ পুনঃব্যবহারযোগ্য `validateRequest` মিডলওয়্যার তৈরি করা, `src/modules/user/user.controller.ts`-এর `createUser` সহজ করা এবং `src/modules/user/user.routes.ts`-এ `validateRequest(CreateUserSchema)` যুক্ত করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/middlewares/validateRequest.ts`**: যেকোনো Zod স্কিমা (`schema: z.ZodType`) নিয়ে `req.body` ভ্যালিডেট করার জন্য একটি পুনঃব্যবহারযোগ্য Express middleware (`validateRequest`) তৈরি করা হয়েছে।
2. **`src/modules/user/user.controller.ts`**: `createUser` থেকে inline Zod ভ্যালিডেশন সরিয়ে কন্ট্রোলারটিকে পরিষ্কার রাখা হয়েছে।
3. **`src/modules/user/user.routes.ts`**: `POST /` রাউটে `userController.createUser`-এর আগে `validateRequest(CreateUserSchema)` মিডলওয়্যার যুক্ত করা হয়েছে।

---

### ১. `src/middlewares/validateRequest.ts` — পুনঃব্যবহারযোগ্য Zod Validation Middleware

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

প্রতিটি কন্ট্রোলারের ভেতরে বারবার `safeParse` আর `400` এরর রেসপন্স না লিখে, এক জায়গায় একটি সাধারণ middleware বানালে পুরো প্রজেক্টের যেকোনো রাউটে সেটি সহজেই ব্যবহার করা যায়।

#### সম্পূর্ণ কোড

```ts
import type { NextFunction, Request, Response } from "express"
import { z } from "zod"

export const validateRequest = (schema: z.ZodType) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const result = await schema.safeParseAsync(req.body)
		if (!result.success) {
			res.status(400).json({
				success: false,
				message: result.error.issues[0]?.message ?? "Invalid input",
				error: z.flattenError(result.error),
			})
			return
		}
		req.body = result.data
		next()
	}
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { NextFunction, Request, Response } from "express"`)**: Express middleware-এর প্যারামিটারগুলোর জন্য type-only import (`next` ফাংশন পরবর্তী হ্যান্ডলারে নিয়ন্ত্রণ পাঠায়)।
- **Line 2 (`import { z } from "zod"`)**: `z.ZodType` এবং `z.flattenError` ব্যবহারের জন্য `z` ইম্পোর্ট করা হয়েছে।
- **Line 4 (`export const validateRequest = (schema: z.ZodType) => {`)**: একটি higher-order ফাংশন (middleware factory), যা যেকোনো Zod স্কিমা (`z.ZodType`) ইনপুট নিয়ে একটি Express middleware রিটার্ন করে।
- **Line 5 (`return async (req: Request, res: Response, next: NextFunction) => {`)**: Async middleware রিটার্ন করে যাতে sync ও async উভয় ধরনের Zod স্কিমাই কাজ করে।
- **Line 6 (`const result = await schema.safeParseAsync(req.body)`)**: Exception থ্রো না করে asynchronously `req.body` যাচাই করে।
- **Lines 7–14 (`if (!result.success) { ... }`)**:
  - `400 Bad Request` স্ট্যাটাস পাঠায়।
  - Line 10: `result.error.issues[0]?.message ?? "Invalid input"` দিয়ে মূল এরর মেসেজ দেখায়।
  - Line 11: `z.flattenError(result.error)` দিয়ে ফিল্ড-ভিত্তিক এরর ডিটেইলস দেখায়।
  - Line 13: early `return` করে যাতে ভ্যালিডেশন ব্যর্থ হলে `next()` কল না হয়।
- **Line 15 (`req.body = result.data`)**: কাঁচা `req.body`-এর জায়গায় Zod দিয়ে স্যানিটাইজ ও ভ্যালিডেট করা `result.data` (`trim`, `toLowerCase` সহ) সেট করে দেয়।
- **Line 16 (`next()`)**: ডেটা সঠিক হলে কন্ট্রোলারে (`userController.createUser`) যাওয়ার অনুমতি দেয়।

---

### ২. `src/modules/user/user.controller.ts` — সরলীকৃত `createUser`

#### কেন পরিবর্তন করা হয়েছে?

ভ্যালিডেশনের কাজটি রুট মিডলওয়্যারে চলে যাওয়ায় কন্ট্রোলারে আর `zod` বা `CreateUserSchema` রাখার প্রয়োজন নেই।

#### পরিবর্তিত কোড

```ts
import type { Request, Response } from "express"
import * as userService from "./user.service"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)
	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 1–2**: শুধু Express টাইপ ও `userService` ইম্পোর্ট রাখা হয়েছে।
- **Line 5 (`const result = await userService.createUser(req.body)`)**: `validateRequest(CreateUserSchema)` থেকে ভ্যালিডেট হয়ে আসা পরিষ্কার `req.body` সরাসরি সার্ভিসে পাঠায়।

---

### ৩. `src/modules/user/user.routes.ts` — রাউটে Middleware যুক্ত করা

#### কেন পরিবর্তন করা হয়েছে?

`POST /api/users` হিট করলে কন্ট্রোলারে ঢোকার আগেই যেন `validateRequest(CreateUserSchema)` চলে, সেজন্য রাউটে middleware হিসেবে বসানো হয়েছে।

#### সম্পূর্ণ কোড

```ts
import { Router } from "express"
import { validateRequest } from "../../middlewares/validateRequest"
import * as userController from "./user.controller"
import { CreateUserSchema } from "./user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 2 (`import { validateRequest } from "../../middlewares/validateRequest"`)**: তৈরি করা `validateRequest` middleware ইম্পোর্ট করা হয়েছে।
- **Line 4 (`import { CreateUserSchema } from "./user.validation"`)**: `CreateUserSchema` ইম্পোর্ট করা হয়েছে।
- **Lines 8–12 (`userRoutes.post("/", validateRequest(CreateUserSchema), userController.createUser)`)**: প্রতিটি `POST /api/users` রিকোয়েস্টে প্রথমে `validateRequest(CreateUserSchema)` চলবে, এবং ডেটা সঠিক হলেই কেবল `userController.createUser` রান হবে।
