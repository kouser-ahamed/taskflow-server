# Commit: `feat: export User and NewUser inferred types in users schema`

## Part 1: English Version

This document explains exporting the `User` and `NewUser` TypeScript types inferred from `userTable` in `src/db/schema/users.ts`.

---

### Summary of Changes

1. **`src/db/schema/users.ts`**: Added and exported `User` (`$inferSelect`) and `NewUser` (`$inferInsert`) TypeScript types directly from `userTable`.

---

### 1. `src/db/schema/users.ts` — Inferred TypeScript Types

#### File Purpose

Instead of manually duplicating TypeScript interfaces for database rows (which can drift out of sync with the schema), Drizzle ORM automatically infers exact select and insert types from `userTable`.

#### Modified Code

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})

export type User = typeof userTable.$inferSelect
export type NewUser = typeof userTable.$inferInsert
```

#### Line-by-Line Explanation

- **Line 11 (`export type User = typeof userTable.$inferSelect`)**:
  - Uses Drizzle's `$inferSelect` helper to generate the exact TypeScript type of a row returned from `SELECT` queries (`{ id: number; name: string; age: number; email: string; phone: string | null }`).
  - Exported so services, controllers, and utilities can type fetched user records safely.
- **Line 12 (`export type NewUser = typeof userTable.$inferInsert`)**:
  - Uses Drizzle's `$inferInsert` helper to generate the TypeScript type required when inserting a new row (`{ name: string; age: number; email: string; phone?: string | null | undefined }`).
  - Notice `id` is omitted because it is `generatedAlwaysAsIdentity()`, and `phone` is optional because it does not have `.notNull()`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/users.ts` ফাইলে `userTable` থেকে স্বয়ংক্রিয়ভাবে ইনফার করা `User` এবং `NewUser` TypeScript টাইপ এক্সপোর্ট করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/users.ts`**: `userTable` থেকে `$inferSelect` ও `$inferInsert` ব্যবহার করে `User` ও `NewUser` TypeScript টাইপ তৈরি এবং এক্সপোর্ট করা হয়েছে।

---

### ১. `src/db/schema/users.ts` — Inferred TypeScript Types

#### কেন এই টাইপগুলো যোগ করা হয়েছে?

ডাটাবেজের প্রতিটি টেবিলের জন্য আলাদাভাবে হাতে TypeScript interface লিখলে schema পরিবর্তনের সাথে সাথে সেগুলো পুরোনো হয়ে যাওয়ার ঝুঁকি থাকে। Drizzle ORM-এর `$inferSelect` ও `$inferInsert` ব্যবহার করলে schema থেকেই স্বয়ংক্রিয়ভাবে নির্ভুল টাইপ পাওয়া যায়।

#### পরিবর্তিত কোড

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})

export type User = typeof userTable.$inferSelect
export type NewUser = typeof userTable.$inferInsert
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 11 (`export type User = typeof userTable.$inferSelect`)**:
  - Drizzle-এর `$inferSelect` দিয়ে ডাটাবেজ থেকে `SELECT` করে পাওয়া একটি পূর্ণ ইউজার রো-এর টাইপ তৈরি করা হয়েছে (`{ id: number; name: string; age: number; email: string; phone: string | null }`)।
  - সার্ভিস ও কন্ট্রোলারে ডাটাবেজ থেকে আসা ইউজার ডেটা টাইপ-সেফভাবে ব্যবহারের জন্য এটি এক্সপোর্ট করা হয়েছে।
- **Line 12 (`export type NewUser = typeof userTable.$inferInsert`)**:
  - Drizzle-এর `$inferInsert` দিয়ে নতুন ইউজার `INSERT` করার সময় যে ডেটা পাঠাতে হবে তার টাইপ তৈরি করা হয়েছে (`{ name: string; age: number; email: string; phone?: string | null | undefined }`)।
  - এখানে `id` নেই কারণ সেটি `generatedAlwaysAsIdentity()`, আর `phone` ঐচ্ছিক (optional) কারণ কলামটিতে `.notNull()` দেওয়া নেই।
