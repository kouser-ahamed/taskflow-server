# Commit: `feat: add profiles Drizzle schema`

## Part 1: English Version

This document explains creating `src/db/schema/profile.ts` to define the `profiles` table in PostgreSQL with a 1-to-1 foreign-key relationship to `usersTable`, along with inferred TypeScript types `Profile` and `NewProfile`.

---

### Summary of Changes

1. **`src/db/schema/profile.ts`**: Defined `profilesTable` (`"profiles"`) with `userId` referencing `usersTable.id` (`onDelete: "cascade"`, `.unique()`), optional profile fields (`bio`, `avatarUrl`, `address`), timestamps (`createdAt`, `updatedAt`), and exported `Profile` / `NewProfile` types.

---

### 1. `src/db/schema/profile.ts` — Profiles Table Schema

#### File Purpose

Stores extended user profile details (`bio`, `avatarUrl`, `address`) separately from core `users` data, linked via a 1-to-1 relationship (`userId` unique foreign key) with automatic cascade deletion when a user is removed.

#### Full Code

```ts
import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const profilesTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.unique()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	bio: text(),
	avatarUrl: varchar("avatar_url", { length: 500 }),
	address: varchar({ length: 256 }),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export type Profile = typeof profilesTable.$inferSelect
export type NewProfile = typeof profilesTable.$inferInsert
```

#### Line-by-Line Explanation

- **Line 1 (`import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"`)**: Imports PostgreSQL table and column builders from Drizzle.
- **Line 2 (`import { usersTable } from "@/db/schema/users"`)**: Imports `usersTable` using the `@/` path alias to define the foreign-key reference.
- **Line 4 (`export const profilesTable = pgTable("profiles", {`)**: Defines and exports the `"profiles"` table schema.
- **Line 5 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**: Auto-incrementing integer primary key (`GENERATED ALWAYS AS IDENTITY`).
- **Lines 6–9 (`userId: integer("user_id").notNull().unique().references(() => usersTable.id, { onDelete: "cascade" }),`)**:
  - Maps the JS property `userId` to the PostgreSQL column `user_id`.
  - `.notNull()` and `.unique()` enforce a strict 1-to-1 relationship (one profile per user).
  - `.references(() => usersTable.id, { onDelete: "cascade" })` creates a foreign key to `users.id` that automatically deletes the profile if the user is deleted.
- **Line 10 (`bio: text(),`)**: Optional unlimited-length text column for user bio.
- **Line 11 (`avatarUrl: varchar("avatar_url", { length: 500 }),`)**: Optional `varchar(500)` column (`avatar_url` in SQL) for storing a profile image URL.
- **Line 12 (`address: varchar({ length: 256 }),`)**: Optional `varchar(256)` column for the user's address.
- **Lines 13–14 (`createdAt`, `updatedAt`)**: Required `timestamp` columns (`created_at`, `updated_at`) that default to the current time (`defaultNow()`).
- **Lines 17–18 (`Profile`, `NewProfile`)**: Exports inferred TypeScript types for `SELECT` (`Profile`) and `INSERT` (`NewProfile`) operations.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/profile.ts` তৈরি করে PostgreSQL-এ `usersTable`-এর সাথে 1-to-1 foreign-key সম্পর্কসহ `profiles` টেবিল এবং `Profile` ও `NewProfile` TypeScript টাইপ সংজ্ঞায়িত করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/profile.ts`**: `usersTable.id`-এর সাথে যুক্ত `userId` (`onDelete: "cascade"`, `.unique()`), ঐচ্ছিক প্রোফাইল ফিল্ড (`bio`, `avatarUrl`, `address`), টাইমস্ট্যাম্প (`createdAt`, `updatedAt`) এবং `Profile` / `NewProfile` টাইপসহ `profilesTable` তৈরি করা হয়েছে।

---

### ১. `src/db/schema/profile.ts` — Profiles Table Schema

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

মূল `users` টেবিল পরিষ্কার রেখে ইউজারের অতিরিক্ত প্রোফাইল তথ্য (`bio`, `avatarUrl`, `address`) আলাদা `profiles` টেবিলে সংরক্ষণ করার জন্য এবং ইউজার ডিলিট হলে তার প্রোফাইলও যেন স্বয়ংক্রিয়ভাবে ডিলিট হয় (`cascade`) সেজন্য এই schema তৈরি করা হয়েছে।

#### সম্পূর্ণ কোড

```ts
import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const profilesTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.unique()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	bio: text(),
	avatarUrl: varchar("avatar_url", { length: 500 }),
	address: varchar({ length: 256 }),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export type Profile = typeof profilesTable.$inferSelect
export type NewProfile = typeof profilesTable.$inferInsert
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"`)**: Drizzle থেকে PostgreSQL-এর টেবিল ও কলাম টাইপ ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import { usersTable } from "@/db/schema/users"`)**: Foreign-key রেফারেন্স দেওয়ার জন্য `@/` অ্যালাইয়াস ব্যবহার করে `usersTable` ইম্পোর্ট করা হয়েছে।
- **Line 4 (`export const profilesTable = pgTable("profiles", {`)**: `"profiles"` নামের টেবিল schema তৈরি ও এক্সপোর্ট করা হয়েছে।
- **Line 5 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**: Auto-incrementing পূর্ণসংখ্যা Primary Key কলাম।
- **Lines 6–9 (`userId: integer("user_id").notNull().unique().references(() => usersTable.id, { onDelete: "cascade" }),`)**:
  - কোডের `userId` প্রোপার্টি SQL-এ `user_id` কলামের সাথে ম্যাপ করা হয়েছে।
  - `.notNull()` ও `.unique()` দেওয়ায় প্রতিটি ইউজারের জন্য সর্বোচ্চ একটি করে প্রোফাইল থাকবে (1-to-1 সম্পর্ক)।
  - `.references(() => usersTable.id, { onDelete: "cascade" })` দেওয়ায় `users` টেবিল থেকে কোনো ইউজার ডিলিট হলে তার প্রোফাইলও অটোমেটিক ডিলিট হয়ে যাবে।
- **Line 10 (`bio: text(),`)**: ঐচ্ছিক ও বড় লেখা রাখার উপযোগী `text` কলাম।
- **Line 11 (`avatarUrl: varchar("avatar_url", { length: 500 }),`)**: প্রোফাইল ছবির URL রাখার জন্য ৫০০ অক্ষরের ঐচ্ছিক কলাম (`avatar_url`)।
- **Line 12 (`address: varchar({ length: 256 }),`)**: ঠিকানা রাখার জন্য ২৫৬ অক্ষরের ঐচ্ছিক কলাম।
- **Lines 13–14 (`createdAt`, `updatedAt`)**: বাধ্যতামূলক `timestamp` কলাম (`created_at`, `updated_at`), যেগুলোতে ডিফল্টভাবে বর্তমান সময় (`defaultNow()`) বসে।
- **Lines 17–18 (`Profile`, `NewProfile`)**: `SELECT` (`Profile`) এবং `INSERT` (`NewProfile`) কুয়েরির জন্য ইনফার করা TypeScript টাইপ এক্সপোর্ট করা হয়েছে।
