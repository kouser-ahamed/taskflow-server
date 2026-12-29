# Commit: `fix: return dynamic status code in updateUser and use PATCH route`

## Part 1: English Version

This document explains returning the proper dynamic HTTP status code (`404` or `409`) in `updateUser` inside `src/modules/user/user.controller.ts` and switching the update endpoint from `PUT` to `PATCH` in `src/modules/user/user.routes.ts`.

---

### Summary of Changes

1. **`src/modules/user/user.controller.ts`**: Updated `updateUser` to compute `statusCode` (`404` when `"User not found"`, `409` for duplicate email conflicts) and pass `statusCode` to `res.status(statusCode)`.
2. **`src/modules/user/user.routes.ts`**: Changed `userRoutes.put("/:id", ...)` to `userRoutes.patch("/:id", ...)` to accurately reflect partial updates.

---

### 1. `src/modules/user/user.controller.ts` — Dynamic Error Status in `updateUser`

#### File Purpose

Ensures `updateUser` returns the right HTTP status code depending on the failure reason: `404 Not Found` if the user doesn't exist, or `409 Conflict` if the new email already belongs to another user.

#### Modified Code

```ts
export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.error === "User not found" ? 404 : 409
		res.status(statusCode).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User updated successfully",
		data: result.data,
	})
}
```

#### Line-by-Line Explanation

- **Line 50 (`const statusCode = result.error === "User not found" ? 404 : 409`)**: Uses a ternary expression to pick `404` when the user does not exist, and `409` (Conflict) when `result.error` is `"User with this email already exists"`.
- **Line 51 (`res.status(statusCode).json({`)**: Uses the computed `statusCode` instead of a hardcoded `404` so clients receive accurate HTTP error statuses.

---

### 2. `src/modules/user/user.routes.ts` — Switch `PUT` to `PATCH`

#### File Purpose

Aligns the HTTP method with REST conventions: because `updateUser` supports partial updates (`Partial<NewUser>`), `PATCH` is the semantically accurate method.

#### Modified Code

```ts
import { Router } from "express"
import * as userController from "./user.controller"

export const userRoutes = Router()

userRoutes.post("/", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### Line-by-Line Explanation

- **Line 9 (`userRoutes.patch("/:id", userController.updateUser)`)**: Replaces `userRoutes.put(...)` with `userRoutes.patch(...)` so `PATCH /api/users/:id` handles partial user updates.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.controller.ts`-এর `updateUser`-এ ডাইনামিক HTTP status কোড (`404` বা `409`) রিটার্ন করা এবং `src/modules/user/user.routes.ts`-এ `PUT`-এর বদলে `PATCH` রুট ব্যবহার করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.controller.ts`**: `updateUser`-এ `"User not found"` হলে `404` এবং duplicate email হলে `409` (`statusCode`) রিটার্ন করার জন্য `res.status(statusCode)` ব্যবহার করা হয়েছে।
2. **`src/modules/user/user.routes.ts`**: Partial update-এর REST নিয়ম অনুসারে `userRoutes.put("/:id", ...)` পরিবর্তন করে `userRoutes.patch("/:id", ...)` করা হয়েছে।

---

### ১. `src/modules/user/user.controller.ts` — `updateUser`-এ ডাইনামিক Status Code

#### কেন পরিবর্তন করা হয়েছে?

`updateUser`-এ দুই ধরনের error হতে পারে: ইউজার না পাওয়া গেলে (`404 Not Found`) অথবা নতুন ইমেইল অন্য কারও থাকলে (`409 Conflict`)। সব ক্ষেত্রে `404` না পাঠিয়ে কারণ অনুযায়ী সঠিক status কোড পাঠানোর জন্য এটি আপডেট করা হয়েছে।

#### পরিবর্তিত কোড

```ts
export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.error === "User not found" ? 404 : 409
		res.status(statusCode).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User updated successfully",
		data: result.data,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 50 (`const statusCode = result.error === "User not found" ? 404 : 409`)**: Ternary অপারেটর দিয়ে চেক করা হয়েছে—error যদি `"User not found"` হয় তাহলে `404`, আর duplicate email-এর কারণে ব্যর্থ হলে `409` (Conflict) সেট হবে।
- **Line 51 (`res.status(statusCode).json({`)**: হার্ডকোডেড `404`-এর বদলে নির্ধারিত `statusCode` পাঠানো হয়েছে।

---

### ২. `src/modules/user/user.routes.ts` — `PUT`-এর জায়গায় `PATCH`

#### কেন পরিবর্তন করা হয়েছে?

যেহেতু `updateUser` ফাংশনটি `Partial<NewUser>` নিয়ে আংশিক (partial) আপডেট করে, তাই REST API-এর প্রচলিত নিয়ম অনুযায়ী `PUT`-এর বদলে `PATCH` মেথড ব্যবহার করা হয়েছে।

#### পরিবর্তিত কোড

```ts
import { Router } from "express"
import * as userController from "./user.controller"

export const userRoutes = Router()

userRoutes.post("/", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 9 (`userRoutes.patch("/:id", userController.updateUser)`)**: `userRoutes.put(...)`-এর পরিবর্তে `userRoutes.patch(...)` দেওয়া হয়েছে, যাতে `PATCH /api/users/:id` দিয়ে আংশিক আপডেট করা যায়।
