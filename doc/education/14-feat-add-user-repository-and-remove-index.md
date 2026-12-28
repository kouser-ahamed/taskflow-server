# Commit: `feat: add user repository layer and remove src/index.ts`

## Part 1: English Version

This document explains creating `src/modules/user/user.repository.ts` (the data-access layer for users) and removing the temporary `src/index.ts` playground script.

---

### Summary of Changes

1. **`src/modules/user/user.repository.ts`**: Added reusable database repository functions (`findAll`, `findById`, `findByEmail`, `createUser`, `updateUser`, `deleteUser`) using Drizzle ORM and `usersTable`.
2. **`src/index.ts` (Deleted)**: Removed the temporary CRUD test script since database operations are now organized in the user module's repository layer.

---

### 1. `src/modules/user/user.repository.ts` — User Data-Access Layer

#### File Purpose

Separates raw Drizzle ORM database queries from Express route handlers and business logic (Repository Pattern). Controllers and services can call clean, type-safe functions like `findById(id)` or `createUser(data)` instead of duplicating SQL/Drizzle queries.

#### Full Code

```ts
import { eq } from "drizzle-orm"
import { db } from "../../db/index.js"
import { type NewUser, usersTable } from "../../db/schema/users"

export const findAll = () => {
	return db.select().from(usersTable)
}

export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	return user
}

export const findByEmail = async (email: string) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email))
	return user
}

export const createUser = async (data: NewUser) => {
	const [user] = await db.insert(usersTable).values(data).returning()
	if (!user) {
		throw new Error("User creation failed")
	}
	return user
}

export const updateUser = async (id: number, data: Partial<NewUser>) => {
	const [user] = await db
		.update(usersTable)
		.set(data)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User update failed")
	}
	return user
}

export const deleteUser = async (id: number) => {
	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User deletion failed")
	}
	return user
}
```

#### Line-by-Line Explanation

- **Line 1 (`import { eq } from "drizzle-orm"`)**: Imports Drizzle's `eq` equality operator for `WHERE` conditions.
- **Line 2 (`import { db } from "../../db/index.js"`)**: Imports the PostgreSQL Drizzle `db` instance.
- **Line 3 (`import { type NewUser, usersTable } from "../../db/schema/users"`)**: Imports `usersTable` and the inferred `NewUser` insert type (`type` keyword ensures type-only import).
- **Lines 5–7 (`findAll`)**: Returns all rows from `usersTable` (`db.select().from(usersTable)`).
- **Lines 9–12 (`findById`)**: Queries `usersTable` where `id` matches, destructures `[user]` from the result array, and returns `user` (or `undefined` if not found).
- **Lines 14–20 (`findByEmail`)**: Queries `usersTable` where `email` matches, destructures `[user]`, and returns `user` (or `undefined` if not found).
- **Lines 22–28 (`createUser`)**:
  - Accepts `data: NewUser` so TypeScript enforces required insert fields (`name`, `age`, `email`).
  - Inserts the row with `.returning()`, checks `if (!user)` to guarantee a non-undefined return type (throwing `"User creation failed"` if empty), and returns `user`.
- **Lines 30–40 (`updateUser`)**:
  - Accepts `id: number` and `data: Partial<NewUser>` (`Partial<...>` makes every field optional so you can update only one or more fields like `{ age: 25 }`).
  - Updates the matching row with `.returning()`, throws `"User update failed"` if no row was updated, and returns `user`.
- **Lines 42–51 (`deleteUser`)**:
  - Deletes the row matching `id` using `.returning()`, throws `"User deletion failed"` if no row matched, and returns the deleted `user`.

---

### 2. `src/index.ts` — Removed

- Deleted the temporary `src/index.ts` playground file since database queries are now structured inside `src/modules/user/user.repository.ts`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.repository.ts` (ইউজারের জন্য ডেটা-অ্যাক্সেস লেয়ার) তৈরি করা এবং অস্থায়ী `src/index.ts` স্ক্রিপ্টটি মুছে ফেলার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.repository.ts`**: Drizzle ORM ও `usersTable` ব্যবহার করে পুনঃব্যবহারযোগ্য ডাটাবেজ ফাংশন (`findAll`, `findById`, `findByEmail`, `createUser`, `updateUser`, `deleteUser`) তৈরি করা হয়েছে।
2. **`src/index.ts` (Deleted)**: ডাটাবেজের কাজগুলো এখন মডিউলার repository লেয়ারে চলে আসায় অস্থায়ী CRUD টেস্ট স্ক্রিপ্টটি ডিলিট করা হয়েছে।

---

### ১. `src/modules/user/user.repository.ts` — User Data-Access Layer

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

Express route বা controller-এর ভেতরে সরাসরি Drizzle ORM কুয়েরি না লিখে সেগুলো আলাদা একটি Repository ফাইলে রাখলে কোড পরিষ্কার থাকে, পুনঃব্যবহার করা সহজ হয় এবং ভবিষ্যতে ডাটাবেজ লজিক পরিবর্তন করা সহজ হয় (Repository Pattern)।

#### সম্পূর্ণ কোড

```ts
import { eq } from "drizzle-orm"
import { db } from "../../db/index.js"
import { type NewUser, usersTable } from "../../db/schema/users"

export const findAll = () => {
	return db.select().from(usersTable)
}

export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	return user
}

export const findByEmail = async (email: string) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email))
	return user
}

export const createUser = async (data: NewUser) => {
	const [user] = await db.insert(usersTable).values(data).returning()
	if (!user) {
		throw new Error("User creation failed")
	}
	return user
}

export const updateUser = async (id: number, data: Partial<NewUser>) => {
	const [user] = await db
		.update(usersTable)
		.set(data)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User update failed")
	}
	return user
}

export const deleteUser = async (id: number) => {
	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User deletion failed")
	}
	return user
}
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { eq } from "drizzle-orm"`)**: `WHERE` শর্তে সমতা (`=`) তুলনার জন্য `eq` অপারেটর ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import { db } from "../../db/index.js"`)**: ডাটাবেজ কানেকশন ইনস্ট্যান্স `db` ইম্পোর্ট করা হয়েছে।
- **Line 3 (`import { type NewUser, usersTable } from "../../db/schema/users"`)**: `usersTable` এবং নতুন ইউজার তৈরির টাইপ `NewUser` (`type` সহ type-only import) ইম্পোর্ট করা হয়েছে।
- **Lines 5–7 (`findAll`)**: `usersTable` থেকে সব ইউজারের তালিকা রিটার্ন করে।
- **Lines 9–12 (`findById`)**: নির্দিষ্ট `id` অনুযায়ী ইউজার খুঁজে `[user]` হিসেবে destructure করে রিটার্ন করে (না পেলে `undefined`)।
- **Lines 14–20 (`findByEmail`)**: নির্দিষ্ট `email` অনুযায়ী ইউজার খুঁজে `[user]` রিটার্ন করে (না পেলে `undefined`)।
- **Lines 22–28 (`createUser`)**:
  - `data: NewUser` প্যারামিটার নেওয়ায় টাইপ-সেফভাবে `name`, `age`, `email` বাধ্যতামূলক থাকে।
  - `.insert(...).values(data).returning()` দিয়ে ডেটা ইনসার্ট করে; `if (!user)` চেক করে এরর থ্রো করা হয়েছে যাতে রিটার্ন টাইপ নিশ্চিতভাবে `User` হয় (`undefined` না থাকে)।
- **Lines 30–40 (`updateUser`)**:
  - `id: number` এবং `data: Partial<NewUser>` নেয় (`Partial<...>` দেওয়ায় যেকোনো ১টি বা একাধিক ফিল্ড আপডেট করা যায়)।
  - `.update(...).set(data).where(...).returning()` দিয়ে আপডেট করে এবং রেকর্ড না পাওয়া গেলে `"User update failed"` এরর থ্রো করে।
- **Lines 42–51 (`deleteUser`)**:
  - `id` অনুযায়ী ইউজার ডিলিট করে `.returning()` দিয়ে ডিলিট হওয়া রেকর্ড রিটার্ন করে, আর না পাওয়া গেলে `"User deletion failed"` এরর থ্রো করে।

---

### ২. `src/index.ts` — মুছে ফেলা হয়েছে

- ডাটাবেজের সব CRUD অপারেশন এখন `src/modules/user/user.repository.ts`-এ গুছিয়ে নেওয়ায় অস্থায়ী `src/index.ts` ফাইলটি প্রজেক্ট থেকে বাদ দেওয়া হয়েছে।
