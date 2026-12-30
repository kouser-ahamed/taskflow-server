# Commit: `feat: add dueDate and timezone timestamps to todos schema`

## Part 1: English Version

This document explains updating `src/db/schema/todos.ts` to add a `dueDate` column, enable `{ withTimezone: true }` on timestamps (`dueDate`, `createdAt`, `updatedAt`), and remove the redundant `completed` column.

---

### Summary of Changes

1. **`src/db/schema/todos.ts`**:
   - Added `dueDate: timestamp("due_date", { withTimezone: true })` (optional).
   - Updated `createdAt` and `updatedAt` to use `{ withTimezone: true }` (`TIMESTAMPTZ` in PostgreSQL).
   - Removed the redundant `completed` boolean column since `isDone` and `status` already track completion.

---

### 1. `src/db/schema/todos.ts` — `dueDate` & Timezone-Aware Timestamps

#### File Purpose

Stores `timestamptz` (timezone-aware UTC timestamps) in PostgreSQL so dates behave reliably across different server and client timezones, and allows tasks to have an optional `dueDate`.

#### Modified Code

```ts
	isDone: boolean("is_done").default(false).notNull(),
	dueDate: timestamp("due_date", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
```

#### Line-by-Line Explanation

- **Line 33 (`isDone: boolean("is_done").default(false).notNull(),`)**: Kept `isDone` as the single boolean completion flag (removed `completed` to avoid duplicate flags).
- **Line 34 (`dueDate: timestamp("due_date", { withTimezone: true }),`)**: Optional timezone-aware `due_date` timestamp (`TIMESTAMPTZ`) for task deadlines.
- **Lines 35–37 (`createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),`)**: Stores creation time with timezone info (`TIMESTAMPTZ`) defaulting to `now()`.
- **Lines 38–40 (`updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),`)**: Stores last update time with timezone info (`TIMESTAMPTZ`) defaulting to `now()`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/todos.ts`-এ `dueDate` কলাম যোগ করা, টাইমস্ট্যাম্পগুলোতে (`dueDate`, `createdAt`, `updatedAt`) `{ withTimezone: true }` চালু করা এবং অপ্রয়োজনীয় `completed` কলামটি সরানোর বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/todos.ts`**:
   - ঐচ্ছিক `dueDate: timestamp("due_date", { withTimezone: true })` কলাম যোগ করা হয়েছে।
   - `createdAt` এবং `updatedAt`-এ `{ withTimezone: true }` (`TIMESTAMPTZ`) সেট করা হয়েছে।
   - `isDone` ও `status` থাকায় ডুপ্লিকেট `completed` কলামটি সরিয়ে ফেলা হয়েছে।

---

### ১. `src/db/schema/todos.ts` — `dueDate` ও Timezone-Aware Timestamps

#### কেন এই পরিবর্তন করা হয়েছে?

বিভিন্ন টাইমজোন থেকে ইউজার বা সার্ভার ব্যবহার করলে `TIMESTAMPTZ` (`withTimezone: true`) ব্যবহার করা নিরাপদ, এবং প্রতিটি টাস্কে ঐচ্ছিক ডেডলাইন (`dueDate`) রাখার জন্য এই পরিবর্তন করা হয়েছে।

#### পরিবর্তিত কোড

```ts
	isDone: boolean("is_done").default(false).notNull(),
	dueDate: timestamp("due_date", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 33 (`isDone: boolean("is_done").default(false).notNull(),`)**: ডুপ্লিকেট `completed` কলামটি বাদ দিয়ে শুধু `isDone` রাখা হয়েছে।
- **Line 34 (`dueDate: timestamp("due_date", { withTimezone: true }),`)**: টাস্কের শেষ সময়সীমা রাখার জন্য ঐচ্ছিক `due_date` (`TIMESTAMPTZ`) কলাম।
- **Lines 35–37 (`createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),`)**: টাইমজোনসহ তৈরির সময় (`TIMESTAMPTZ`) সংরক্ষণ করে, ডিফল্ট `now()`।
- **Lines 38–40 (`updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),`)**: টাইমজোনসহ সর্বশেষ আপডেটের সময় (`TIMESTAMPTZ`) সংরক্ষণ করে, ডিফল্ট `now()`।
