# Commit: `feat: add user service layer`

## Part 1: English Version

This document explains creating `src/modules/user/user.service.ts` (the business-logic layer for users) and every function and line inside it.

---

### Summary of Changes

1. **`src/modules/user/user.service.ts`**: Added the user service functions (`getAllUsers`, `getUserById`, `getUserByEmail`, `createUser`, `updateUser`, `deleteUser`) that wrap `UserRepository` calls with business validations (duplicate email checks, existence checks) and consistent `{ ok: true | false, ... }` responses for mutations.

---

### 1. `src/modules/user/user.service.ts` — User Business Logic Layer

#### File Purpose

Sits between the Express controller/routes and `user.repository.ts` (Service Pattern). Instead of putting validation rules (such as checking for duplicate emails or verifying a user exists before updating/deleting) inside controllers or repositories, the service layer enforces all business rules in one place.

#### Full Code

```ts
import type { NewUser } from "../../db/schema/users"
import * as UserRepository from "./user.repository"

export const getAllUsers = async () => {
	return UserRepository.findAll()
}

export const getUserById = async (id: number) => {
	return UserRepository.findById(id)
}

export const getUserByEmail = async (email: string) => {
	return UserRepository.findByEmail(email)
}

export const createUser = async (payload: NewUser) => {
	const existingUser = await UserRepository.findByEmail(payload.email)
	if (existingUser) {
		return { ok: false as const, error: "User with this email already exists" }
	}
	const user = await UserRepository.createUser(payload)
	return {
		ok: true as const,
		message: "User created successfully",
		data: user,
	}
}

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	if (payload.email && payload.email !== existingUser.email) {
		const emailExists = await UserRepository.findByEmail(payload.email)
		if (emailExists) {
			return {
				ok: false as const,
				error: "User with this email already exists",
			}
		}
	}
	const updatedUser = await UserRepository.updateUser(id, payload)
	return {
		ok: true as const,
		message: "User updated successfully",
		data: updatedUser,
	}
}

export const deleteUser = async (id: number) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	const deletedUser = await UserRepository.deleteUser(id)
	return {
		ok: true as const,
		message: "User deleted successfully",
		data: deletedUser,
	}
}
```

#### Line-by-Line Explanation

- **Line 1 (`import type { NewUser } from "../../db/schema/users"`)**: Type-only import of `NewUser` so payloads for creating and updating users are strictly typed.
- **Line 2 (`import * as UserRepository from "./user.repository"`)**: Imports all repository functions under the `UserRepository` namespace for clear separation from service functions.
- **Lines 4–6 (`getAllUsers`)**: Delegates to `UserRepository.findAll()` to fetch all users.
- **Lines 8–10 (`getUserById`)**: Delegates to `UserRepository.findById(id)` to fetch a single user by `id`.
- **Lines 12–14 (`getUserByEmail`)**: Delegates to `UserRepository.findByEmail(email)` to fetch a user by `email`.
- **Lines 16–27 (`createUser`)**:
  - **Lines 17–20**: Checks if a user with `payload.email` already exists; if so, returns `{ ok: false as const, error: "User with this email already exists" }`. Using `as const` narrows `ok` to literal `false` (discriminated union) so TypeScript knows `error` exists when `ok === false`.
  - **Lines 21–26**: Creates the user via `UserRepository.createUser(payload)` and returns `{ ok: true as const, message: "User created successfully", data: user }`.
- **Lines 29–48 (`updateUser`)**:
  - **Lines 30–33**: Checks if the user exists by `id`; if not, returns `{ ok: false as const, error: "User not found" }` instead of letting the repository throw.
  - **Lines 34–42**: If `payload.email` is provided and differs from the user's current email, verifies no other user already uses that email.
  - **Lines 43–47**: Calls `UserRepository.updateUser(id, payload)` and returns `{ ok: true as const, message: "User updated successfully", data: updatedUser }`.
- **Lines 50–61 (`deleteUser`)**:
  - **Lines 51–54**: Checks if the user exists by `id`; if not, returns `{ ok: false as const, error: "User not found" }`.
  - **Lines 55–60**: Calls `UserRepository.deleteUser(id)` and returns `{ ok: true as const, message: "User deleted successfully", data: deletedUser }`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.service.ts` (ইউজারের বিজনেস-লজিক লেয়ার) তৈরি করা এবং এর ভেতরের প্রতিটি ফাংশন ও লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.service.ts`**: ইউজার সংক্রান্ত বিজনেস লজিক ফাংশন (`getAllUsers`, `getUserById`, `getUserByEmail`, `createUser`, `updateUser`, `deleteUser`) যোগ করা হয়েছে—যেখানে `UserRepository` কল করার আগে duplicate email চেক, user existence চেক এবং mutation-এর জন্য `{ ok: true | false, ... }` ফরম্যাটে রেসপন্স রিটার্ন করা হয়েছে।

---

### ১. `src/modules/user/user.service.ts` — User Business Logic Layer

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

Express controller ও `user.repository.ts`-এর মাঝখানে Service লেয়ার থাকে (Service Pattern)। ইমেইল ডুপ্লিকেট কিনা বা আপডেট/ডিলিট করার আগে ইউজার আছে কিনা—এ ধরনের বিজনেস লজিক কন্ট্রোলার বা রিপোজিটরিতে না রেখে এক জায়গায় (`user.service.ts`) রাখলে কোড পরিষ্কার ও মেইনটেইন করা সহজ হয়।

#### সম্পূর্ণ কোড

```ts
import type { NewUser } from "../../db/schema/users"
import * as UserRepository from "./user.repository"

export const getAllUsers = async () => {
	return UserRepository.findAll()
}

export const getUserById = async (id: number) => {
	return UserRepository.findById(id)
}

export const getUserByEmail = async (email: string) => {
	return UserRepository.findByEmail(email)
}

export const createUser = async (payload: NewUser) => {
	const existingUser = await UserRepository.findByEmail(payload.email)
	if (existingUser) {
		return { ok: false as const, error: "User with this email already exists" }
	}
	const user = await UserRepository.createUser(payload)
	return {
		ok: true as const,
		message: "User created successfully",
		data: user,
	}
}

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	if (payload.email && payload.email !== existingUser.email) {
		const emailExists = await UserRepository.findByEmail(payload.email)
		if (emailExists) {
			return {
				ok: false as const,
				error: "User with this email already exists",
			}
		}
	}
	const updatedUser = await UserRepository.updateUser(id, payload)
	return {
		ok: true as const,
		message: "User updated successfully",
		data: updatedUser,
	}
}

export const deleteUser = async (id: number) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	const deletedUser = await UserRepository.deleteUser(id)
	return {
		ok: true as const,
		message: "User deleted successfully",
		data: deletedUser,
	}
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import type { NewUser } from "../../db/schema/users"`)**: `NewUser` টাইপটি শুধু type-checking-এর জন্য ইম্পোর্ট করা হয়েছে, যাতে create ও update-এর `payload` টাইপ-সেফ থাকে।
- **Line 2 (`import * as UserRepository from "./user.repository"`)**: `user.repository.ts`-এর সব ফাংশনকে `UserRepository` namespace-এর অধীনে ইম্পোর্ট করা হয়েছে।
- **Lines 4–6 (`getAllUsers`)**: `UserRepository.findAll()` কল করে সব ইউজার রিটার্ন করে।
- **Lines 8–10 (`getUserById`)**: `UserRepository.findById(id)` কল করে নির্দিষ্ট ইউজার রিটার্ন করে।
- **Lines 12–14 (`getUserByEmail`)**: `UserRepository.findByEmail(email)` কল করে ইমেইল অনুযায়ী ইউজার রিটার্ন করে।
- **Lines 16–27 (`createUser`)**:
  - **Lines 17–20**: `payload.email` দিয়ে আগে থেকেই ইউজার আছে কিনা চেক করে; থাকলে `{ ok: false as const, error: "User with this email already exists" }` রিটার্ন করে। `as const` দেওয়ায় TypeScript `ok`-কে literal `false` ধরে discriminated union তৈরি করে।
  - **Lines 21–26**: নতুন ইউজার তৈরি করে `{ ok: true as const, message: "User created successfully", data: user }` রিটার্ন করে।
- **Lines 29–48 (`updateUser`)**:
  - **Lines 30–33**: প্রথমে `findById(id)` দিয়ে দেখে ইউজার আছে কিনা; না থাকলে রিপোজিটরি থেকে এরর থ্রো হওয়ার আগেই `{ ok: false as const, error: "User not found" }` রিটার্ন করে।
  - **Lines 34–42**: `payload.email` দেওয়া থাকলে এবং সেটি আগের ইমেইলের চেয়ে আলাদা হলে, নতুন ইমেইলটি অন্য কারও আছে কিনা তা যাচাই করে।
  - **Lines 43–47**: `UserRepository.updateUser(id, payload)` চালিয়ে `{ ok: true as const, message: "User updated successfully", data: updatedUser }` রিটার্ন করে।
- **Lines 50–61 (`deleteUser`)**:
  - **Lines 51–54**: `findById(id)` দিয়ে ইউজার আছে কিনা যাচাই করে; না থাকলে `{ ok: false as const, error: "User not found" }` রিটার্ন করে।
  - **Lines 55–60**: `UserRepository.deleteUser(id)` চালিয়ে `{ ok: true as const, message: "User deleted successfully", data: deletedUser }` রিটার্ন করে।
