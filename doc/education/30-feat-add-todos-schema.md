# Commit: `feat: add todos Drizzle schema with status and priority enums`

## Part 1: English Version

This document explains creating `src/db/schema/todos.ts` to define the `todos` table in PostgreSQL, along with `todoStatusEnum`, `todoPriorityEnum`, a 1-to-many foreign-key relation to `usersTable`, and inferred TypeScript types `Todo` and `NewTodo`.

---

### Summary of Changes

1. **`src/db/schema/todos.ts`**:
   - Defined `todoStatusEnum` (`"pending" | "in_progress" | "completed"`) and `todoPriorityEnum` (`"low" | "medium" | "high"`).
   - Defined `todosTable` (`"todos"`) with `userId` referencing `usersTable.id` (`onDelete: "cascade"`), `title`, `description`, `status`, `priority`, `isDone`, `completed`, `createdAt`, and `updatedAt`.
   - Exported `Todo` (`$inferSelect`) and `NewTodo` (`$inferInsert`) TypeScript types.

---

### 1. `src/db/schema/todos.ts` — Todos Table Schema

#### File Purpose

Models tasks/todos in PostgreSQL with strict enum types for workflow `status` and `priority`, linked to `usersTable` in a 1-to-many relationship (one user can own many todos) with automatic cascade deletion.

#### Full Code

```ts
import {
	boolean,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const todoStatusEnum = pgEnum("todo_status", [
	"pending",
	"in_progress",
	"completed",
])

export const todoPriorityEnum = pgEnum("todo_priority", [
	"low",
	"medium",
	"high",
])

export const todosTable = pgTable("todos", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	title: varchar({ length: 256 }).notNull(),
	description: text(),
	status: todoStatusEnum().default("pending").notNull(),
	priority: todoPriorityEnum().default("medium").notNull(),
	isDone: boolean("is_done").default(false).notNull(),
	completed: boolean().default(false).notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export type Todo = typeof todosTable.$inferSelect
export type NewTodo = typeof todosTable.$inferInsert
```

#### Line-by-Line Explanation

- **Lines 1–9**: Imports PostgreSQL column and enum builders (`boolean`, `integer`, `pgEnum`, `pgTable`, `text`, `timestamp`, `varchar`) from Drizzle.
- **Line 10 (`import { usersTable } from "@/db/schema/users"`)**: Imports `usersTable` using the `@/` path alias for the foreign-key reference.
- **Lines 12–16 (`todoStatusEnum`)**: Creates a PostgreSQL `ENUM` type `"todo_status"` restricting `status` to `"pending"`, `"in_progress"`, or `"completed"`.
- **Lines 18–22 (`todoPriorityEnum`)**: Creates a PostgreSQL `ENUM` type `"todo_priority"` restricting `priority` to `"low"`, `"medium"`, or `"high"`.
- **Line 24 (`export const todosTable = pgTable("todos", {`)**: Defines and exports the `"todos"` table schema.
- **Line 25 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**: Auto-incrementing primary key.
- **Lines 26–28 (`userId`)**: Required foreign key (`user_id`) referencing `usersTable.id` with `onDelete: "cascade"` (without `.unique()`, allowing one user to have many todos).
- **Line 29 (`title: varchar({ length: 256 }).notNull(),`)**: Required task title up to 256 characters.
- **Line 30 (`description: text(),`)**: Optional unlimited-length task description.
- **Line 31 (`status: todoStatusEnum().default("pending").notNull(),`)**: Required enum status defaulting to `"pending"`.
- **Line 32 (`priority: todoPriorityEnum().default("medium").notNull(),`)**: Required enum priority defaulting to `"medium"`.
- **Line 33 (`isDone: boolean("is_done").default(false).notNull(),`)**: Required boolean flag (`is_done`) defaulting to `false`.
- **Line 34 (`completed: boolean().default(false).notNull(),`)**: Required boolean flag defaulting to `false`.
- **Lines 35–36 (`createdAt`, `updatedAt`)**: Required timestamps (`created_at`, `updated_at`) defaulting to `now()`.
- **Lines 39–40 (`Todo`, `NewTodo`)**: Exports inferred TypeScript types for `SELECT` and `INSERT` queries.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/db/schema/todos.ts` তৈরি করে PostgreSQL-এ `todos` টেবিল, `todoStatusEnum`, `todoPriorityEnum`, `usersTable`-এর সাথে 1-to-many সম্পর্ক এবং `Todo` ও `NewTodo` TypeScript টাইপ সংজ্ঞায়িত করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/todos.ts`**:
   - `todoStatusEnum` (`"pending" | "in_progress" | "completed"`) এবং `todoPriorityEnum` (`"low" | "medium" | "high"`) তৈরি করা হয়েছে।
   - `usersTable.id`-এর সাথে যুক্ত `userId` (`onDelete: "cascade"`), `title`, `description`, `status`, `priority`, `isDone`, `completed`, `createdAt`, এবং `updatedAt` কলামসহ `todosTable` তৈরি করা হয়েছে।
   - `Todo` (`$inferSelect`) এবং `NewTodo` (`$inferInsert`) টাইপ এক্সপোর্ট করা হয়েছে।

---

### ১. `src/db/schema/todos.ts` — Todos Table Schema

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

টাস্ক বা todo ডেটা সংরক্ষণের জন্য PostgreSQL-এ একটি `todos` টেবিল তৈরি করা হয়েছে, যেখানে `status` ও `priority`-র জন্য strict enum থাকবে এবং একজন ইউজারের অধীনে একাধিক todo (1-to-many সম্পর্ক) রাখা যাবে।

#### সম্পূর্ণ কোড

```ts
import {
	boolean,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const todoStatusEnum = pgEnum("todo_status", [
	"pending",
	"in_progress",
	"completed",
])

export const todoPriorityEnum = pgEnum("todo_priority", [
	"low",
	"medium",
	"high",
])

export const todosTable = pgTable("todos", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	title: varchar({ length: 256 }).notNull(),
	description: text(),
	status: todoStatusEnum().default("pending").notNull(),
	priority: todoPriorityEnum().default("medium").notNull(),
	isDone: boolean("is_done").default(false).notNull(),
	completed: boolean().default(false).notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export type Todo = typeof todosTable.$inferSelect
export type NewTodo = typeof todosTable.$inferInsert
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 1–9**: Drizzle থেকে PostgreSQL-এর কলাম ও enum বিল্ডার (`boolean`, `integer`, `pgEnum`, `pgTable`, `text`, `timestamp`, `varchar`) ইম্পোর্ট করা হয়েছে।
- **Line 10 (`import { usersTable } from "@/db/schema/users"`)**: Foreign-key রেফারেন্সের জন্য `@/` অ্যালাইয়াস দিয়ে `usersTable` ইম্পোর্ট করা হয়েছে।
- **Lines 12–16 (`todoStatusEnum`)**: `"todo_status"` নামের PostgreSQL `ENUM` তৈরি করে, যা শুধু `"pending"`, `"in_progress"`, বা `"completed"` মান গ্রহণ করে।
- **Lines 18–22 (`todoPriorityEnum`)**: `"todo_priority"` নামের PostgreSQL `ENUM` তৈরি করে, যা শুধু `"low"`, `"medium"`, বা `"high"` মান গ্রহণ করে।
- **Line 24 (`export const todosTable = pgTable("todos", {`)**: `"todos"` টেবিল schema তৈরি ও এক্সপোর্ট করা হয়েছে।
- **Line 25 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**: Auto-incrementing পূর্ণসংখ্যা Primary Key কলাম।
- **Lines 26–28 (`userId`)**: `usersTable.id`-এর সাথে যুক্ত বাধ্যতামূলক foreign key (`user_id`), যেখানে `onDelete: "cascade"` থাকায় ইউজার ডিলিট হলে তার সব todo-ও ডিলিট হয়ে যাবে (এখানে `.unique()` নেই, তাই একজন ইউজারের অনেকগুলো todo থাকতে পারবে)।
- **Line 29 (`title: varchar({ length: 256 }).notNull(),`)**: সর্বোচ্চ ২৫৬ অক্ষরের বাধ্যতামূলক শিরোনাম কলাম।
- **Line 30 (`description: text(),`)**: ঐচ্ছিক ও বড় বিবরণ রাখার জন্য `text` কলাম।
- **Line 31 (`status: todoStatusEnum().default("pending").notNull(),`)**: বাধ্যতামূলক enum `status` কলাম, যার ডিফল্ট মান `"pending"`।
- **Line 32 (`priority: todoPriorityEnum().default("medium").notNull(),`)**: বাধ্যতামূলক enum `priority` কলাম, যার ডিফল্ট মান `"medium"`।
- **Line 33 (`isDone: boolean("is_done").default(false).notNull(),`)**: বাধ্যতামূলক `boolean` কলাম (`is_done`), ডিফল্ট `false`।
- **Line 34 (`completed: boolean().default(false).notNull(),`)**: বাধ্যতামূলক `boolean` কলাম, ডিফল্ট `false`।
- **Lines 35–36 (`createdAt`, `updatedAt`)**: বাধ্যতামূলক টাইমস্ট্যাম্প (`created_at`, `updated_at`), ডিফল্ট বর্তমান সময় (`defaultNow()`)।
- **Lines 39–40 (`Todo`, `NewTodo`)**: `SELECT` ও `INSERT` কুয়েরির জন্য ইনফার করা TypeScript টাইপ এক্সপোর্ট করা হয়েছে।
