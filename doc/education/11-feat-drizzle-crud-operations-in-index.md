# Commit: `feat: add drizzle CRUD examples in src/index.ts`

## Part 1: English Version

This document explains all four Drizzle ORM CRUD (Create, Read, Update, Delete) examples added to `src/index.ts` for `userTable`, line by line.

---

### Summary of Changes

1. **`src/index.ts`**: Replaced the previous `select now()` connection check with four clearly titled Drizzle ORM CRUD examples (commented out so each can be uncommented and run independently):
   - **1. Insert 3 Users** (`db.insert(userTable).values([...]).returning()`)
   - **2. Get All Users** (`db.select().from(userTable)`)
   - **3. Update User Age by Email** (`db.update(userTable).set({ age: 25 }).where(eq(...)).returning()`)
   - **4. Delete Last User by Email** (`db.delete(userTable).where(eq(...)).returning()`)

---

### 1. `src/index.ts` — Drizzle CRUD Operations

#### File Purpose

Serves as a hands-on playground script (`bunx tsx src/index.ts`) demonstrating how to insert, read, update, and delete rows in PostgreSQL using Drizzle ORM and `userTable`.

#### Full Code

```ts
// ==================== 1. Insert 3 Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const insertedUsers = await db
// 			.insert(userTable)
// 			.values([
// 				{
// 					name: "Kouser Ahamed",
// 					age: 24,
// 					email: "kouser@example.com",
// 					phone: "01711111111",
// 				},
// 				{
// 					name: "Rahim Uddin",
// 					age: 26,
// 					email: "rahim@example.com",
// 					phone: "01822222222",
// 				},
// 				{
// 					name: "Karim Hasan",
// 					age: 22,
// 					email: "karim@example.com",
// 					phone: "01933333333",
// 				},
// 			])
// 			.returning()
//
// 		console.log("3 users inserted successfully:", insertedUsers)
// 	} catch (error) {
// 		console.error("Failed to insert users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 2. Get All Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const users = await db.select().from(userTable)
// 		console.log("All users:", users)
// 	} catch (error) {
// 		console.error("Failed to fetch users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()

// ==================== 3. Update User Age by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const updatedUser = await db
// 			.update(userTable)
// 			.set({ age: 25 })
// 			.where(eq(userTable.email, "kouser@example.com"))
// 			.returning()
//
// 		console.log("User updated successfully:", updatedUser)
// 	} catch (error) {
// 		console.error("Failed to update user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 4. Delete Last User by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const deletedUser = await db
// 			.delete(userTable)
// 			.where(eq(userTable.email, "karim@example.com"))
// 			.returning()

// 		console.log("User deleted successfully:", deletedUser)
// 	} catch (error) {
// 		console.error("Failed to delete user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()
```

#### Line-by-Line Explanation

- **Section 1 — Insert 3 Users (Lines 1–42)**:
  - **Lines 2–3**: Imports the `db` instance (`./db/index`) and `userTable` schema (`./db/schema/users`).
  - **Lines 7–29 (`db.insert(userTable).values([...]).returning()`)**: Inserts an array of 3 user objects (`name`, `age`, `email`, `phone`) into `users` in a single query. `.returning()` returns the newly inserted rows (including auto-generated `id`s).
  - **Lines 31–39 (`console.log`, `catch`, `finally`, `main()`)**: Logs the inserted rows, sets `process.exitCode = 1` on error, closes the `pg` pool (`db.$client.end()`), and executes `main()`.

- **Section 2 — Get All Users (Lines 44–59)**:
  - **Line 50 (`const users = await db.select().from(userTable)`)**: Queries and returns all rows and columns from `userTable`.
  - **Line 51 (`console.log("All users:", users)`)**: Prints the list of all users.
  - **Lines 52–59**: Handles errors, closes the pool in `finally`, and runs `main()`.

- **Section 3 — Update User Age by Email (Lines 61–84)**:
  - **Line 62 (`import { eq } from "drizzle-orm"`)**: Imports the `eq` (equals) operator to build a `WHERE` filter.
  - **Lines 68–72 (`db.update(userTable).set({ age: 25 }).where(eq(userTable.email, "kouser@example.com")).returning()`)**: Updates `age` to `25` for the row matching `email = "kouser@example.com"` and returns the updated row.
  - **Lines 74–84**: Logs the updated user, handles errors, closes the pool, and executes `main()`.

- **Section 4 — Delete Last User by Email (Lines 86–107)**:
  - **Line 87 (`import { eq } from "drizzle-orm"`)**: Imports `eq` for filtering the row to delete.
  - **Lines 93–96 (`db.delete(userTable).where(eq(userTable.email, "karim@example.com")).returning()`)**: Deletes the row matching `email = "karim@example.com"` and returns the deleted row.
  - **Lines 98–107**: Logs the deleted user, handles errors, closes the pool, and executes `main()`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/index.ts` ফাইলে `userTable`-এর উপর যুক্ত করা Drizzle ORM-এর চারটি CRUD (Create, Read, Update, Delete) উদাহরণের প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/index.ts`**: আগের `select now()` কানেকশন টেস্ট কোডের পরিবর্তে স্পষ্ট শিরোনামসহ চারটি Drizzle ORM CRUD উদাহরণ যোগ করা হয়েছে (সবগুলো comment করা আছে যাতে প্রয়োজনমতো যেকোনো একটি uncomment করে চালানো যায়):
   - **১. Insert 3 Users** (`db.insert(userTable).values([...]).returning()`)
   - **২. Get All Users** (`db.select().from(userTable)`)
   - **৩. Update User Age by Email** (`db.update(userTable).set({ age: 25 }).where(eq(...)).returning()`)
   - **৪. Delete Last User by Email** (`db.delete(userTable).where(eq(...)).returning()`)

---

### ১. `src/index.ts` — Drizzle CRUD Operations

#### কেন এই ফাইলটি আপডেট করা হয়েছে?

`bunx tsx src/index.ts` চালিয়ে PostgreSQL ডাটাবেজে Drizzle ORM-এর মাধ্যমে কীভাবে ডেটা insert, read, update এবং delete করতে হয় তা অনুশীলন ও যাচাই করার জন্য এই উদাহরণগুলো রাখা হয়েছে।

#### সম্পূর্ণ কোড

```ts
// ==================== 1. Insert 3 Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const insertedUsers = await db
// 			.insert(userTable)
// 			.values([
// 				{
// 					name: "Kouser Ahamed",
// 					age: 24,
// 					email: "kouser@example.com",
// 					phone: "01711111111",
// 				},
// 				{
// 					name: "Rahim Uddin",
// 					age: 26,
// 					email: "rahim@example.com",
// 					phone: "01822222222",
// 				},
// 				{
// 					name: "Karim Hasan",
// 					age: 22,
// 					email: "karim@example.com",
// 					phone: "01933333333",
// 				},
// 			])
// 			.returning()
//
// 		console.log("3 users inserted successfully:", insertedUsers)
// 	} catch (error) {
// 		console.error("Failed to insert users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 2. Get All Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const users = await db.select().from(userTable)
// 		console.log("All users:", users)
// 	} catch (error) {
// 		console.error("Failed to fetch users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()

// ==================== 3. Update User Age by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const updatedUser = await db
// 			.update(userTable)
// 			.set({ age: 25 })
// 			.where(eq(userTable.email, "kouser@example.com"))
// 			.returning()
//
// 		console.log("User updated successfully:", updatedUser)
// 	} catch (error) {
// 		console.error("Failed to update user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 4. Delete Last User by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const deletedUser = await db
// 			.delete(userTable)
// 			.where(eq(userTable.email, "karim@example.com"))
// 			.returning()

// 		console.log("User deleted successfully:", deletedUser)
// 	} catch (error) {
// 		console.error("Failed to delete user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Section 1 — Insert 3 Users (Lines 1–42)**:
  - **Lines 2–3**: `db` ইনস্ট্যান্স (`./db/index`) এবং `userTable` schema (`./db/schema/users`) ইম্পোর্ট করা হয়েছে।
  - **Lines 7–29 (`db.insert(userTable).values([...]).returning()`)**: একসাথে ৩ জন ইউজারের অবজেক্ট (`name`, `age`, `email`, `phone`) অ্যারে আকারে পাস করে `users` টেবিলে ইনসার্ট করা হয়েছে। `.returning()` দেওয়ায় ইনসার্ট হওয়া রো-গুলো (auto-generated `id`-সহ) রিটার্ন পাওয়া যায়।
  - **Lines 31–39**: ফলাফল কনসোলে প্রিন্ট করা, এরর হলে `process.exitCode = 1` সেট করা, `finally`-তে `db.$client.end()` দিয়ে কানেকশন পুল বন্ধ করা এবং `main()` কল করা হয়েছে।

- **Section 2 — Get All Users (Lines 44–59)**:
  - **Line 50 (`const users = await db.select().from(userTable)`)**: `users` টেবিলের সব কলাম ও সব রো নিয়ে আসে।
  - **Line 51 (`console.log("All users:", users)`)**: সব ইউজারের তালিকা প্রিন্ট করে।
  - **Lines 52–59**: এরর হ্যান্ডলিং, `finally`-তে কানেকশন বন্ধ ও `main()` কল।

- **Section 3 — Update User Age by Email (Lines 61–84)**:
  - **Line 62 (`import { eq } from "drizzle-orm"`)**: `WHERE` শর্ত দেওয়ার জন্য `eq` (equal) অপারেটর ইম্পোর্ট করা হয়েছে।
  - **Lines 68–72 (`db.update(userTable).set({ age: 25 }).where(eq(userTable.email, "kouser@example.com")).returning()`)**: যার `email` `"kouser@example.com"` তার `age` পরিবর্তন করে `25` সেট করে এবং আপডেট হওয়া রেকর্ডটি রিটার্ন করে।
  - **Lines 74–84**: আপডেট হওয়া ইউজার প্রিন্ট করা, এরর হ্যান্ডলিং ও কানেকশন পুল বন্ধ করা।

- **Section 4 — Delete Last User by Email (Lines 86–107)**:
  - **Line 87 (`import { eq } from "drizzle-orm"`)**: কোন রো ডিলিট হবে তা নির্দিষ্ট করার জন্য `eq` ইম্পোর্ট করা হয়েছে।
  - **Lines 93–96 (`db.delete(userTable).where(eq(userTable.email, "karim@example.com")).returning()`)**: যার `email` `"karim@example.com"` সেই শেষ ইউজারটিকে টেবিল থেকে ডিলিট করে এবং ডিলিট হওয়া রেকর্ডটি রিটার্ন করে।
  - **Lines 98–107**: ডিলিট হওয়া ইউজার প্রিন্ট করা, এরর হ্যান্ডলিং ও `finally`-তে কানেকশন পুল বন্ধ করা।
