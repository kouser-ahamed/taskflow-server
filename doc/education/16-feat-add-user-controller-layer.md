# Commit: `feat: add user controller layer`

## Part 1: English Version

This document explains creating `src/modules/user/user.controller.ts` (the HTTP controller layer for users) and every handler function and line inside it.

---

### Summary of Changes

1. **`src/modules/user/user.controller.ts`**: Added Express request handlers (`createUser`, `getAllUsers`, `getUserById`, `updateUser`, `deleteUser`) that parse HTTP requests, call `userService`, and return standardized JSON responses with appropriate HTTP status codes (`200`, `201`, `404`, `409`).

---

### 1. `src/modules/user/user.controller.ts` — User HTTP Controller Layer

#### File Purpose

Separates HTTP request/response handling (`req`, `res`, status codes, JSON formatting) from business logic (`user.service.ts`). Each controller function reads params/body from Express, delegates work to `userService`, and formats the final HTTP response.

#### Full Code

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

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	res.status(200).json({
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)
	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User fetched successfully",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		res.status(404).json({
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

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.deleteUser(id)
	if (!result.ok) {
		res.status(404).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User deleted successfully",
		data: result.data,
	})
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { Request, Response } from "express"`)**: Type-only import of Express's `Request` and `Response` types for typing route handlers cleanly without emitting runtime imports.
- **Line 2 (`import * as userService from "./user.service"`)**: Imports all service functions under the `userService` namespace.
- **Lines 4–18 (`createUser`)**:
  - **Line 5**: Calls `userService.createUser(req.body)` with the parsed JSON request body.
  - **Lines 6–12**: If `!result.ok` (duplicate email), sends HTTP `409 Conflict` with `{ success: false, message: result.error }` and returns early.
  - **Lines 13–17**: Otherwise sends HTTP `201 Created` with `{ success: true, message: "User created successfully", data: result.data }`.
- **Lines 20–27 (`getAllUsers`)**:
  - **Line 21**: Calls `userService.getAllUsers()` (note `_req` has a leading underscore because it's unused).
  - **Lines 22–26**: Returns HTTP `200 OK` with `{ success: true, message: "Users fetched successfully", data: users }`.
- **Lines 29–44 (`getUserById`)**:
  - **Line 30**: Converts `req.params.id` from `string` to `number`.
  - **Line 31**: Fetches the user via `userService.getUserById(id)`.
  - **Lines 32–38**: If `!user`, sends HTTP `404 Not Found` and returns early.
  - **Lines 39–43**: Sends HTTP `200 OK` with the found `user`.
- **Lines 46–61 (`updateUser`)**:
  - **Lines 47–48**: Parses `id` and passes `(id, req.body)` to `userService.updateUser`.
  - **Lines 49–55**: If `!result.ok`, sends HTTP `404` with `result.error` and returns early.
  - **Lines 56–60**: Sends HTTP `200 OK` with `result.data`.
- **Lines 63–78 (`deleteUser`)**:
  - **Lines 64–65**: Parses `id` and calls `userService.deleteUser(id)`.
  - **Lines 66–72**: If `!result.ok`, sends HTTP `404` with `result.error` and returns early.
  - **Lines 73–77**: Sends HTTP `200 OK` with the deleted user data (`result.data`).

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.controller.ts` (ইউজারের HTTP কন্ট্রোলার লেয়ার) তৈরি করা এবং এর ভেতরের প্রতিটি হ্যান্ডলার ফাংশন ও লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.controller.ts`**: Express রিকোয়েস্ট হ্যান্ডলার (`createUser`, `getAllUsers`, `getUserById`, `updateUser`, `deleteUser`) যোগ করা হয়েছে, যা HTTP রিকোয়েস্ট থেকে ডেটা নিয়ে `userService` কল করে এবং উপযুক্ত HTTP status কোড (`200`, `201`, `404`, `409`)-সহ JSON রেসপন্স পাঠায়।

---

### ১. `src/modules/user/user.controller.ts` — User HTTP Controller Layer

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

বিজনেস লজিক (`user.service.ts`) থেকে HTTP রিকোয়েস্ট ও রেসপন্স হ্যান্ডলিং (`req`, `res`, status code, JSON ফরম্যাট) আলাদা রাখার জন্য Controller লেয়ার তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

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

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	res.status(200).json({
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)
	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User fetched successfully",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		res.status(404).json({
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

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.deleteUser(id)
	if (!result.ok) {
		res.status(404).json({
			success: false,
			message: result.error,
		})
		return
	}
	res.status(200).json({
		success: true,
		message: "User deleted successfully",
		data: result.data,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { Request, Response } from "express"`)**: Express-এর `Request` ও `Response` টাইপ শুধু compile-time টাইপ চেকিংয়ের জন্য `import type` দিয়ে ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import * as userService from "./user.service"`)**: `user.service.ts`-এর সব ফাংশন `userService` নামে ইম্পোর্ট করা হয়েছে।
- **Lines 4–18 (`createUser`)**:
  - **Line 5**: `req.body` থেকে পাওয়া JSON ডেটা `userService.createUser`-এ পাঠায়।
  - **Lines 6–12**: `!result.ok` হলে (ইমেইল ডুপ্লিকেট থাকলে) `409 Conflict` স্ট্যাটাসসহ `{ success: false, message: result.error }` পাঠিয়ে early `return` করে।
  - **Lines 13–17**: সফল হলে `201 Created` স্ট্যাটাসসহ নতুন তৈরি ইউজার ডেটা রিটার্ন করে।
- **Lines 20–27 (`getAllUsers`)**:
  - **Line 21**: `userService.getAllUsers()` থেকে সব ইউজার নিয়ে আসে (`_req` ব্যবহার না হওয়ায় সামনে `_` দেওয়া হয়েছে)।
  - **Lines 22–26**: `200 OK` স্ট্যাটাসসহ সব ইউজারের তালিকা JSON আকারে পাঠায়।
- **Lines 29–44 (`getUserById`)**:
  - **Line 30**: URL param `req.params.id`-কে `Number()` দিয়ে সংখ্যায় রূপান্তর করে।
  - **Line 31**: `userService.getUserById(id)` দিয়ে ইউজার খোঁজে।
  - **Lines 32–38**: ইউজার না পেলে (`!user`) `404 Not Found` পাঠিয়ে `return` করে।
  - **Lines 39–43**: পাওয়া গেলে `200 OK` স্ট্যাটাসসহ ইউজার ডেটা পাঠায়।
- **Lines 46–61 (`updateUser`)**:
  - **Lines 47–48**: `id` ও `req.body` পাস করে `userService.updateUser` চালায়।
  - **Lines 49–55**: `!result.ok` হলে `404` স্ট্যাটাসসহ `result.error` পাঠিয়ে `return` করে।
  - **Lines 56–60**: সফল হলে `200 OK` স্ট্যাটাসসহ আপডেট হওয়া ইউজার ডেটা পাঠায়।
- **Lines 63–78 (`deleteUser`)**:
  - **Lines 64–65**: `id` দিয়ে `userService.deleteUser(id)` চালায়।
  - **Lines 66–72**: `!result.ok` হলে `404` স্ট্যাটাসসহ `result.error` পাঠিয়ে `return` করে।
  - **Lines 73–77**: সফল হলে `200 OK` স্ট্যাটাসসহ ডিলিট হওয়া ইউজার ডেটা পাঠায়।
