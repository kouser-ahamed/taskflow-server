# Commit: `feat: add user API routes in src/app.ts and rename usersTable`

## Part 1: English Version

This document explains renaming `userTable` to `usersTable` in `src/db/schema/users.ts` and adding the `/api/users` REST endpoints (`GET /api/users`, `POST /api/users`, `GET /api/users/:id`) in `src/app.ts`.

---

### Summary of Changes

1. **`src/db/schema/users.ts`**: Renamed the exported schema constant from `userTable` to `usersTable` (and updated `$inferSelect` / `$inferInsert` references accordingly).
2. **`src/app.ts`**: Imported `eq`, `db`, and `usersTable`, and added three user API endpoints:
   - `GET /api/users` — fetch all users
   - `POST /api/users` — create a new user
   - `GET /api/users/:id` — fetch a single user by `id` (with a `404` response if not found)

---

### 1. `src/db/schema/users.ts` — Rename `userTable` to `usersTable`

#### File Purpose

Renames the schema export to `usersTable` so it matches the PostgreSQL `"users"` table name pluralization consistently across routes and queries.

#### Full Code & Line-by-Line Explanation

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})

export type User = typeof usersTable.$inferSelect
export type NewUser = typeof usersTable.$inferInsert
```

- **Line 3 (`export const usersTable = pgTable("users", {`)**: Renamed from `userTable` to `usersTable` for clearer plural naming matching the `"users"` table.
- **Lines 11–12 (`export type User ...`, `export type NewUser ...`)**: Updated `typeof userTable` to `typeof usersTable` so the inferred select and insert types stay in sync.

---

### 2. `src/app.ts` — User API Routes

#### File Purpose

Connects Express HTTP routes directly to Drizzle ORM (`db` and `usersTable`) to expose endpoints for listing, creating, and fetching individual users.

#### Full Code & Line-by-Line Explanation

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { type Request, type Response } from "express"
import { db } from "./db/index.js"
import { usersTable } from "./db/schema/users"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})

app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
})

app.post("/api/users", async (req: Request, res: Response) => {
	const [user] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: user,
	})
})

app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	if (!user) {
		return res.status(404).json({
			success: false,
			message: "User not found",
		})
	}
	res.status(200).json({
		success: true,
		message: "User fetched successfully",
		data: user,
	})
})
```

- **Line 3 (`import { eq } from "drizzle-orm"`)**: Imports Drizzle's `eq` equality helper for filtering by `id` in `WHERE` clauses.
- **Line 5 (`import { db } from "./db/index.js"`)**: Imports the configured Drizzle `db` instance.
- **Line 6 (`import { usersTable } from "./db/schema/users"`)**: Imports the renamed `usersTable` schema.
- **Lines 28–35 (`app.get("/api/users", ...)`)**:
  - `await db.select().from(usersTable)`: Fetches all user rows from PostgreSQL.
  - `res.status(200).json({ success: true, message: "Users fetched successfully", data: users })`: Returns HTTP `200 OK` with the users array.
- **Lines 37–44 (`app.post("/api/users", ...)`)**:
  - `const [user] = await db.insert(usersTable).values(req.body).returning()`: Inserts the JSON payload from `req.body` into `usersTable`, uses `.returning()` to get the created row, and destructures the first element (`[user]`).
  - `res.status(201).json({ success: true, message: "User created successfully", data: user })`: Returns HTTP `201 Created` with the newly created user.
- **Lines 46–60 (`app.get("/api/users/:id", ...)`)**:
  - **Line 47 (`const id = Number(req.params.id)`)**: Extracts `:id` from the URL params and converts it to a `number` (matching the integer `id` column).
  - **Line 48 (`const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))`)**: Queries the single row where `usersTable.id` equals `id` and destructures the first result.
  - **Lines 49–54 (`if (!user) { return res.status(404).json(...) }`)**: If no user exists with that `id`, returns HTTP `404 Not Found` immediately so execution stops before sending a `200` response.
  - **Lines 55–59 (`res.status(200).json(...)`)**: Returns HTTP `200 OK` with the found `user` object.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/users.ts`-এ `userTable`-এর নাম পরিবর্তন করে `usersTable` করা এবং `src/app.ts`-এ `/api/users` REST endpoint (`GET /api/users`, `POST /api/users`, `GET /api/users/:id`) যোগ করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/users.ts`**: এক্সপোর্ট করা schema কনস্ট্যান্টের নাম `userTable` থেকে `usersTable` করা হয়েছে (এবং `$inferSelect` / `$inferInsert` রেফারেন্স আপডেট করা হয়েছে)।
2. **`src/app.ts`**: `eq`, `db` ও `usersTable` ইম্পোর্ট করে ইউজার সংক্রান্ত তিনটি API endpoint যোগ করা হয়েছে:
   - `GET /api/users` — সব ইউজার নিয়ে আসা
   - `POST /api/users` — নতুন ইউজার তৈরি করা
   - `GET /api/users/:id` — `id` অনুযায়ী নির্দিষ্ট একজন ইউজার নিয়ে আসা (না পাওয়া গেলে `404` রিটার্নসহ)

---

### ১. `src/db/schema/users.ts` — `userTable` থেকে `usersTable`-এ Rename

#### কেন পরিবর্তন করা হয়েছে?

PostgreSQL টেবিলের নাম `"users"` (plural) হওয়ায় পুরো প্রজেক্টের route ও query-তে নামের সামঞ্জস্য রাখতে schema-র নামও `usersTable` করা হয়েছে।

#### সম্পূর্ণ কোড ও লাইন-বাই-লাইন ব্যাখ্যা

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})

export type User = typeof usersTable.$inferSelect
export type NewUser = typeof usersTable.$inferInsert
```

- **Line 3 (`export const usersTable = pgTable("users", {`)**: `"users"` টেবিলের সাথে মিল রেখে নাম `userTable` থেকে `usersTable` করা হয়েছে।
- **Lines 11–12 (`export type User ...`, `export type NewUser ...`)**: `typeof userTable`-এর বদলে `typeof usersTable` ব্যবহার করে টাইপগুলো আপডেট করা হয়েছে।

---

### ২. `src/app.ts` — User API Routes

#### কেন এই পরিবর্তনগুলো করা হয়েছে?

Express অ্যাপকে সরাসরি Drizzle ORM (`db` ও `usersTable`)-এর সাথে যুক্ত করে HTTP request-এর মাধ্যমে ডাটাবেজ থেকে ইউজার দেখা, নতুন ইউজার তৈরি করা এবং নির্দিষ্ট ID দিয়ে ইউজার খোঁজার API তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড ও লাইন-বাই-লাইন ব্যাখ্যা

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { type Request, type Response } from "express"
import { db } from "./db/index.js"
import { usersTable } from "./db/schema/users"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})

app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "Users fetched successfully",
		data: users,
	})
})

app.post("/api/users", async (req: Request, res: Response) => {
	const [user] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "User created successfully",
		data: user,
	})
})

app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	if (!user) {
		return res.status(404).json({
			success: false,
			message: "User not found",
		})
	}
	res.status(200).json({
		success: true,
		message: "User fetched successfully",
		data: user,
	})
})
```

- **Line 3 (`import { eq } from "drizzle-orm"`)**: SQL `WHERE` শর্তে সমতা (`=`) যাচাইয়ের জন্য Drizzle-এর `eq` ফাংশন ইম্পোর্ট করা হয়েছে।
- **Line 5 (`import { db } from "./db/index.js"`)**: ডাটাবেজে কুয়েরি চালানোর জন্য `db` ইনস্ট্যান্স ইম্পোর্ট করা হয়েছে।
- **Line 6 (`import { usersTable } from "./db/schema/users"`)**: রিনেম করা `usersTable` schema ইম্পোর্ট করা হয়েছে।
- **Lines 28–35 (`app.get("/api/users", ...)`)**:
  - `await db.select().from(usersTable)`: PostgreSQL-এর `users` টেবিল থেকে সব ইউজার নিয়ে আসে।
  - `res.status(200).json(...)`: `200 OK` স্ট্যাটাসসহ সব ইউজারের তালিকা JSON আকারে পাঠায়।
- **Lines 37–44 (`app.post("/api/users", ...)`)**:
  - `const [user] = await db.insert(usersTable).values(req.body).returning()`: ক্লায়েন্টের পাঠানো `req.body` ডেটা `usersTable`-এ ইনসার্ট করে এবং `.returning()` দিয়ে তৈরি হওয়া রেকর্ডটি অ্যারে থেকে destructure করে `user`-এ রাখে।
  - `res.status(201).json(...)`: নতুন রিসোর্স তৈরি হওয়ায় HTTP `201 Created` স্ট্যাটাসসহ তৈরি হওয়া ইউজার ডেটা রিটার্ন করে।
- **Lines 46–60 (`app.get("/api/users/:id", ...)`)**:
  - **Line 47 (`const id = Number(req.params.id)`)**: URL parameter (`:id`) থেকে স্ট্রিং মান নিয়ে `Number()` দিয়ে সংখ্যায় রূপান্তর করে।
  - **Line 48 (`const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))`)**: `usersTable.id` এবং `id` সমান এমন রেকর্ডটি খুঁজে প্রথম এলিমেন্টটি `user`-এ নেয়।
  - **Lines 49–54 (`if (!user) { return res.status(404).json(...) }`)**: ওই `id`-তে কোনো ইউজার না পাওয়া গেলে `404 Not Found` রেসপন্স পাঠিয়ে ফাংশন থেকে বের হয়ে যায় (যাতে নিচের `200` রেসপন্স না চলে)।
  - **Lines 55–59 (`res.status(200).json(...)`)**: ইউজার পাওয়া গেলে `200 OK` স্ট্যাটাসসহ সেই ইউজারের ডেটা রিটার্ন করে।
