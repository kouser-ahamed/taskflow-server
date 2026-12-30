# Commit: `refactor: use sendResponse helper in user controller`

## Part 1: English Version

This document explains refactoring `src/modules/user/user.controller.ts` to replace all direct `res.status(...).json(...)` calls with the reusable `sendResponse` utility.

---

### Summary of Changes

1. **`src/modules/user/user.controller.ts`**: Imported `sendResponse` from `../../utils/sendResponse` and updated all five controller handlers (`createUser`, `getAllUsers`, `getUserById`, `updateUser`, `deleteUser`) to return standardized responses via `sendResponse`.

---

### 1. `src/modules/user/user.controller.ts` — Using `sendResponse` Across All Handlers

#### File Purpose

Ensures every success and error response from the user controller follows the exact same JSON structure defined in `sendResponse.ts`, reducing boilerplate `res.status(...).json(...)` calls.

#### Full Code

```ts
import type { Request, Response } from "express"
import { sendResponse } from "../../utils/sendResponse"
import * as userService from "./user.service"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)
	if (!result.ok) {
		sendResponse(res, {
			statusCode: 409,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)
	if (!user) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: "User not found",
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User fetched successfully",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.error === "User not found" ? 404 : 409
		sendResponse(res, {
			statusCode,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User updated successfully",
		data: result.data,
	})
}

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.deleteUser(id)
	if (!result.ok) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User deleted successfully",
		data: result.data,
	})
}
```

#### Line-by-Line Explanation

- **Line 2 (`import { sendResponse } from "../../utils/sendResponse"`)**: Imports the reusable `sendResponse` helper.
- **Lines 5–21 (`createUser`)**:
  - **Lines 7–14**: On duplicate email (`!result.ok`), calls `sendResponse` with `statusCode: 409`, `success: false`, `message: result.error` and returns early.
  - **Lines 15–20**: On success, calls `sendResponse` with `statusCode: 201`, `success: true`, `"User created successfully"`, and `data: result.data`.
- **Lines 23–31 (`getAllUsers`)**: Calls `sendResponse` with `statusCode: 200` and `data: users`.
- **Lines 33–49 (`getUserById`)**:
  - **Lines 36–43**: If `!user`, sends `404` via `sendResponse` and returns early.
  - **Lines 44–49**: Otherwise sends `200` with `data: user`.
- **Lines 51–69 (`updateUser`)**:
  - **Lines 54–62**: Computes `statusCode` (`404` or `409`) and sends the error via `sendResponse`, returning early.
  - **Lines 63–68**: Sends `200` with `data: result.data`.
- **Lines 71–89 (`deleteUser`)**:
  - **Lines 74–81**: If `!result.ok`, sends `404` via `sendResponse` and returns early.
  - **Lines 82–88**: Sends `200` with the deleted user in `data: result.data`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.controller.ts`-এ সরাসরি `res.status(...).json(...)` ব্যবহারের বদলে `sendResponse` হেল্পার ব্যবহার করে সব রেসপন্স একই ফরম্যাটে আনার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.controller.ts`**: `../../utils/sendResponse` থেকে `sendResponse` ইম্পোর্ট করে পাঁচটি কন্ট্রোলার হ্যান্ডলারে (`createUser`, `getAllUsers`, `getUserById`, `updateUser`, `deleteUser`) একইভাবে JSON রেসপন্স পাঠানো হয়েছে।

---

### ১. `src/modules/user/user.controller.ts` — সব হ্যান্ডলারে `sendResponse` ব্যবহার

#### কেন পরিবর্তন করা হয়েছে?

কন্ট্রোলারের প্রতিটি সফল ও এরর রেসপন্স যেন `sendResponse.ts`-এ নির্ধারিত একই কাঠামো মেনে চলে এবং বারবার `res.status(...).json(...)` না লিখতে হয়—সেজন্য এই রিফ্যাক্টর করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import type { Request, Response } from "express"
import { sendResponse } from "../../utils/sendResponse"
import * as userService from "./user.service"

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)
	if (!result.ok) {
		sendResponse(res, {
			statusCode: 409,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)
	if (!user) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: "User not found",
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User fetched successfully",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.error === "User not found" ? 404 : 409
		sendResponse(res, {
			statusCode,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User updated successfully",
		data: result.data,
	})
}

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.deleteUser(id)
	if (!result.ok) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: result.error,
		})
		return
	}
	sendResponse(res, {
		statusCode: 200,
		success: true,
		message: "User deleted successfully",
		data: result.data,
	})
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 2 (`import { sendResponse } from "../../utils/sendResponse"`)**: কেন্দ্রীয় `sendResponse` হেল্পার ইম্পোর্ট করা হয়েছে।
- **Lines 5–21 (`createUser`)**:
  - **Lines 7–14**: ডুপ্লিকেট ইমেইল হলে (`!result.ok`) `sendResponse` দিয়ে `409` স্ট্যাটাস ও `result.error` পাঠিয়ে early `return` করে।
  - **Lines 15–20**: সফল হলে `201` স্ট্যাটাস ও `result.data` পাঠায়।
- **Lines 23–31 (`getAllUsers`)**: `sendResponse` দিয়ে `200` স্ট্যাটাসসহ `users` তালিকা পাঠায়।
- **Lines 33–49 (`getUserById`)**:
  - **Lines 36–43**: ইউজার না পেলে (`!user`) `404` পাঠিয়ে `return` করে।
  - **Lines 44–49**: পাওয়া গেলে `200` স্ট্যাটাসসহ `user` পাঠায়।
- **Lines 51–69 (`updateUser`)**:
  - **Lines 54–62**: `404` বা `409` স্ট্যাটাস নির্ধারণ করে `sendResponse` দিয়ে এরর পাঠায় ও `return` করে।
  - **Lines 63–68**: সফল হলে `200` স্ট্যাটাসসহ আপডেট হওয়া `result.data` পাঠায়।
- **Lines 71–89 (`deleteUser`)**:
  - **Lines 74–81**: `!result.ok` হলে `404` পাঠিয়ে `return` করে।
  - **Lines 82–88**: সফল হলে `200` স্ট্যাটাসসহ ডিলিট হওয়া ইউজার ডেটা পাঠায়।
