# Commit: `feat: add indexes and TodoPriority type to todos schema`

## Part 1: English Version

This document explains adding PostgreSQL indexes (`todos_user_id_idx`, `todos_status_idx`, `todos_due_date_idx`) and exporting the `TodoPriority` union type in `src/db/schema/todos.ts`.

---

### Summary of Changes

1. **`src/db/schema/todos.ts`**:
   - Imported `index` from `drizzle-orm/pg-core`.
   - Added three B-tree indexes (`todos_user_id_idx`, `todos_status_idx`, `todos_due_date_idx`) in the third argument of `pgTable(...)`.
   - Exported `TodoPriority` (`"low" | "medium" | "high"`) inferred from `todoPriorityEnum.enumValues`.

---

### 1. `src/db/schema/todos.ts` — Indexes & `TodoPriority` Type

#### File Purpose

Improves query performance when filtering todos by user, status, or due date, and provides a reusable TypeScript union type (`TodoPriority`) directly from the PostgreSQL enum definition.

#### Modified Code

```ts
import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"
...
export const todosTable = pgTable(
	"todos",
	{
		...
	},
	(table) => [
		index("todos_user_id_idx").on(table.userId),
		index("todos_status_idx").on(table.status),
		index("todos_due_date_idx").on(table.dueDate),
	],
)

export type Todo = typeof todosTable.$inferSelect
export type NewTodo = typeof todosTable.$inferInsert
export type TodoPriority = (typeof todoPriorityEnum.enumValues)[number]
```

#### Line-by-Line Explanation

- **Line 3 (`index`)**: Imports Drizzle's PostgreSQL `index` builder.
- **Lines 44–48 (`(table) => [ ... ]`)**: Third callback parameter of `pgTable` returning an array of table indexes:
  - **Line 45 (`index("todos_user_id_idx").on(table.userId)`)**: Indexes `user_id` for fast `WHERE user_id = ...` queries.
  - **Line 46 (`index("todos_status_idx").on(table.status)`)**: Indexes `status` for fast filtering by `"pending"`, `"in_progress"`, or `"completed"`.
  - **Line 47 (`index("todos_due_date_idx").on(table.dueDate)`)**: Indexes `due_date` for fast deadline sorting and filtering.
- **Line 54 (`export type TodoPriority = (typeof todoPriorityEnum.enumValues)[number]`)**: Uses an indexed access type (`[number]`) on `enumValues` to derive the exact union type `"low" | "medium" | "high"`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/todos.ts`-এ PostgreSQL ইনডেক্স (`todos_user_id_idx`, `todos_status_idx`, `todos_due_date_idx`) যোগ করা এবং `TodoPriority` টাইপ এক্সপোর্ট করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/todos.ts`**:
   - `drizzle-orm/pg-core` থেকে `index` ইম্পোর্ট করা হয়েছে।
   - `pgTable(...)`-এর তৃতীয় আর্গুমেন্টে তিনটি ইনডেক্স (`todos_user_id_idx`, `todos_status_idx`, `todos_due_date_idx`) যোগ করা হয়েছে।
   - `todoPriorityEnum.enumValues` থেকে `TodoPriority` (`"low" | "medium" | "high"`) টাইপ এক্সপোর্ট করা হয়েছে।

---

### ১. `src/db/schema/todos.ts` — Indexes ও `TodoPriority` Type

#### কেন এই পরিবর্তনগুলো করা হয়েছে?

ইউজার, স্ট্যাটাস বা ডিউ ডেট দিয়ে todo খোঁজা ও সাজানোর গতি (query performance) বাড়ানোর জন্য ইনডেক্স যোগ করা হয়েছে এবং enum মানগুলো টাইপ-সেফভাবে ব্যবহারের জন্য `TodoPriority` টাইপ এক্সপোর্ট করা হয়েছে।

#### পরিবর্তিত কোড

```ts
import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"
...
export const todosTable = pgTable(
	"todos",
	{
		...
	},
	(table) => [
		index("todos_user_id_idx").on(table.userId),
		index("todos_status_idx").on(table.status),
		index("todos_due_date_idx").on(table.dueDate),
	],
)

export type Todo = typeof todosTable.$inferSelect
export type NewTodo = typeof todosTable.$inferInsert
export type TodoPriority = (typeof todoPriorityEnum.enumValues)[number]
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 3 (`index`)**: Drizzle-এর PostgreSQL `index` বিল্ডার ইম্পোর্ট করা হয়েছে।
- **Lines 44–48 (`(table) => [ ... ]`)**: `pgTable`-এর তৃতীয় কলব্যাক ফাংশনে টেবিলের ইনডেক্সগুলো রিটার্ন করা হয়েছে:
  - **Line 45 (`index("todos_user_id_idx").on(table.userId)`)**: `user_id` কলামে ইনডেক্স তৈরি করে, যাতে নির্দিষ্ট ইউজারের সব todo দ্রুত খোঁজা যায়।
  - **Line 46 (`index("todos_status_idx").on(table.status)`)**: `status` কলামে ইনডেক্স তৈরি করে, যাতে `"pending"`, `"in_progress"`, বা `"completed"` অনুযায়ী দ্রুত ফিল্টার করা যায়।
  - **Line 47 (`index("todos_due_date_idx").on(table.dueDate)`)**: `due_date` কলামে ইনডেক্স তৈরি করে, যাতে ডেডলাইন অনুযায়ী দ্রুত sort/filter করা যায়।
- **Line 54 (`export type TodoPriority = (typeof todoPriorityEnum.enumValues)[number]`)**: `enumValues` অ্যারের ওপর `[number]` indexed access টাইপ ব্যবহার করে `"low" | "medium" | "high"` ইউনিয়ন টাইপ তৈরি ও এক্সপোর্ট করা হয়েছে।
