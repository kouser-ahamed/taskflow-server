# Commit: `feat: add users schema, drizzle config, and initial migration`

## Part 1: English Version

This document explains creating the `users` Drizzle schema, configuring `drizzle.config.ts`, generating the initial SQL migration, and adding Drizzle CLI scripts to `package.json` and `README.md`.

---

### Summary of Changes

1. **`src/db/schema/users.ts`**: Defines the PostgreSQL `users` table schema (`userTable`).
2. **`drizzle.config.ts`**: Configures Drizzle Kit (`out`, `schema`, `dialect`, `dbCredentials`).
3. **`drizzle/20261227161911_regular_spencer_smythe/`**: Initial generated `migration.sql` and `snapshot.json` for creating the `users` table.
4. **`package.json` & `README.md`**: Added `db:generate`, `db:migrate`, and `db:push` scripts.

---

### 1. `src/db/schema/users.ts` — Users Table Schema

#### File Purpose

Defines the `users` table structure (columns, types, and constraints like `PRIMARY KEY`, `NOT NULL`, `UNIQUE`) in TypeScript so Drizzle ORM can generate migrations and provide type-safe queries.

#### Full Code & Line-by-Line Explanation

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})
```

- **Line 1 (`import { integer, pgTable, varchar } from "drizzle-orm/pg-core"`)**: Imports PostgreSQL table builder (`pgTable`) and column types (`integer`, `varchar`).
- **Line 3 (`export const userTable = pgTable("users", {`)**: Defines and exports the `"users"` table schema.
- **Line 4 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**: Auto-incrementing integer Primary Key (`GENERATED ALWAYS AS IDENTITY`).
- **Line 5 (`name: varchar({ length: 256 }).notNull(),`)**: Required `varchar(256)` column for the user's name.
- **Line 6 (`age: integer().notNull(),`)**: Required integer column for age.
- **Line 7 (`email: varchar({ length: 256 }).notNull().unique(),`)**: Required and unique `varchar(256)` email column.
- **Line 8 (`phone: varchar({ length: 15 }).unique(),`)**: Optional (nullable) but unique `varchar(15)` phone column.

---

### 2. `drizzle.config.ts` — Drizzle Kit Configuration

#### File Purpose

Tells `drizzle-kit` CLI commands where schema files live, where to output migrations, which SQL dialect to use, and how to connect to the database.

#### Full Code & Line-by-Line Explanation

```ts
import { defineConfig } from "drizzle-kit"
import { env } from "./src/config/env"

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",
	dbCredentials: {
		url: env.DATABASE_URL,
	},
})
```

- **Line 1 (`import { defineConfig } from "drizzle-kit"`)**: Imports `defineConfig` for type-safe configuration.
- **Line 2 (`import { env } from "./src/config/env"`)**: Imports the validated `env.DATABASE_URL` (avoiding unsafe `process.env.DATABASE_URL!` assertions).
- **Line 5 (`out: "./drizzle",`)**: Output directory for generated SQL migrations and snapshots.
- **Line 6 (`schema: "./src/db/schema",`)**: Directory containing schema definitions.
- **Line 7 (`dialect: "postgresql",`)**: Sets PostgreSQL as the target database dialect.
- **Lines 8–10 (`dbCredentials: { url: env.DATABASE_URL }`)**: Passes the validated connection URL.

---

### 3. `drizzle/20261227161911_regular_spencer_smythe/` — Initial Migration

#### `migration.sql`

```sql
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(256) NOT NULL UNIQUE,
	"phone" varchar(15) UNIQUE
);
```

- **Line 1**: Starts creating the `"users"` table.
- **Line 2**: Creates the `id` primary key column backed by the `users_id_seq` identity sequence.
- **Lines 3–6**: Creates `name` (`NOT NULL`), `age` (`NOT NULL`), `email` (`NOT NULL UNIQUE`), and `phone` (`UNIQUE`).
- **`snapshot.json`**: Stores the schema state snapshot so Drizzle Kit can diff future schema changes.

---

### 4. `package.json` & `README.md` — Drizzle CLI Scripts

- **`"db:generate": "drizzle-kit generate"`**: Generates SQL migrations from `src/db/schema`.
- **`"db:migrate": "drizzle-kit migrate"`**: Applies generated migrations to PostgreSQL.
- **`"db:push": "drizzle-kit push"`**: Pushes schema changes directly to PostgreSQL during rapid development.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `users` টেবিলের Drizzle schema তৈরি, `drizzle.config.ts` কনফিগারেশন, জেনারেট হওয়া SQL migration ফাইল এবং `package.json`-এ Drizzle স্ক্রিপ্টগুলো যোগ করার প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/db/schema/users.ts`**: PostgreSQL-এ `users` টেবিলের Drizzle schema (`userTable`) সংজ্ঞায়িত করা হয়েছে।
2. **`drizzle.config.ts`**: Drizzle Kit (`generate`, `migrate`, `push`) চালানোর জন্য schema পথ, output ফোল্ডার (`./drizzle`), dialect (`postgresql`) ও database credentials কনফিগার করা হয়েছে।
3. **`drizzle/20261227161911_regular_spencer_smythe/`**: `drizzle-kit generate` দিয়ে `users` টেবিল তৈরির প্রথম SQL migration (`migration.sql`) ও schema snapshot (`snapshot.json`) জেনারেট করা হয়েছে।
4. **`package.json` ও `README.md`**: `db:generate`, `db:migrate`, এবং `db:push` স্ক্রিপ্ট যোগ করা হয়েছে।

---

### ১. `src/db/schema/users.ts` — Users Table Schema

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

ডাটাবেজের প্রতিটি টেবিলের কাঠামো (কলামের নাম, ডেটা টাইপ, constraint যেমন `PRIMARY KEY`, `NOT NULL`, `UNIQUE`) TypeScript কোডে সংজ্ঞায়িত করার জন্য `src/db/schema/users.ts` তৈরি করা হয়েছে। Drizzle ORM এই schema থেকেই SQL migration জেনারেট করে এবং পুরো প্রজেক্টে টাইপ-সেফ কুয়েরি সুবিধা দেয়।

#### সম্পূর্ণ কোড

```ts
import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 256 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 256 }).notNull().unique(),
	phone: varchar({ length: 15 }).unique(),
})
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { integer, pgTable, varchar } from "drizzle-orm/pg-core"`)**: PostgreSQL-এর জন্য Drizzle-এর table builder (`pgTable`) এবং কলামের টাইপ (`integer`, `varchar`) ইম্পোর্ট করা হয়েছে।
- **Line 3 (`export const userTable = pgTable("users", {`)**: PostgreSQL ডাটাবেজে `"users"` নামের টেবিল তৈরি করার জন্য `userTable` কনস্ট্যান্ট এক্সপোর্ট করা হয়েছে।
- **Line 4 (`id: integer().primaryKey().generatedAlwaysAsIdentity(),`)**:
  - `integer()`: পূর্ণসংখ্যার কলাম।
  - `.primaryKey()`: `id`-কে টেবিলের Primary Key হিসেবে নির্ধারণ করে (প্রতিটি ইউজারের জন্য অনন্য শনাক্তকারী)।
  - `.generatedAlwaysAsIdentity()`: PostgreSQL-এর আধুনিক auto-increment (`GENERATED ALWAYS AS IDENTITY`), যা নিজে থেকেই ১, ২, ৩... এভাবে মান বসিয়ে দেয়।
- **Line 5 (`name: varchar({ length: 256 }).notNull(),`)**: সর্বোচ্চ ২৫৬ অক্ষরের স্ট্রিং (`varchar(256)`) এবং `.notNull()` দেওয়ায় নাম খালি রাখা যাবে না।
- **Line 6 (`age: integer().notNull(),`)**: পূর্ণসংখ্যা টাইপের বয়স কলাম, যা বাধ্যতামূলক (`NOT NULL`)।
- **Line 7 (`email: varchar({ length: 256 }).notNull().unique(),`)**: সর্বোচ্চ ২৫৬ অক্ষরের ইমেইল কলাম; `.notNull()` ও `.unique()` দেওয়ায় প্রতিটি ইউজারের ইমেইল থাকা বাধ্যতামূলক এবং দুটি ইউজারের ইমেইল এক হতে পারবে না।
- **Line 8 (`phone: varchar({ length: 15 }).unique(),`)**: সর্বোচ্চ ১৫ অক্ষরের ফোন নম্বর কলাম। এখানে `.notNull()` নেই (তাই phone ঐচ্ছিক/nullable), তবে দিলে সেটি `.unique()` হতে হবে।

---

### ২. `drizzle.config.ts` — Drizzle Kit Configuration

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

`drizzle-kit` CLI টুল (`generate`, `migrate`, `push`, `studio`) জানার জন্য প্রয়োজন যে schema ফাইলগুলো কোথায় আছে, migration ফাইল কোথায় তৈরি হবে এবং কোন ডাটাবেজে সংযোগ করতে হবে।

#### সম্পূর্ণ কোড

```ts
import { defineConfig } from "drizzle-kit"
import { env } from "./src/config/env"

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",
	dbCredentials: {
		url: env.DATABASE_URL,
	},
})
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { defineConfig } from "drizzle-kit"`)**: Drizzle Kit কনফিগারেশনে TypeScript autocomplete ও টাইপ-চেকিং পেতে `defineConfig` হেল্পার ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import { env } from "./src/config/env"`)**: আগেই ভ্যালিডেট করা `env.DATABASE_URL` ব্যবহার করার জন্য `env` ইম্পোর্ট করা হয়েছে (ফলে `process.env.DATABASE_URL!`-এর মতো অনিরাপদ non-null assertion ব্যবহার করতে হয়নি)।
- **Line 4 (`export default defineConfig({`)**: Drizzle Kit-এর জন্য ডিফল্ট কনফিগ অবজেক্ট এক্সপোর্ট করে।
- **Line 5 (`out: "./drizzle",`)**: জেনারেট হওয়া SQL migration ও snapshot ফাইলগুলো `./drizzle` ফোল্ডারে সেভ হবে।
- **Line 6 (`schema: "./src/db/schema",`)**: `./src/db/schema` ফোল্ডারের ভেতরের সব schema ফাইল (`users.ts` ইত্যাদি) পড়ে migration তৈরি করবে।
- **Line 7 (`dialect: "postgresql",`)**: ডাটাবেজ ইঞ্জিন হিসেবে PostgreSQL নির্দিষ্ট করে।
- **Lines 8–10 (`dbCredentials: { url: env.DATABASE_URL }`)**: ডাটাবেজের সাথে সংযোগ স্থাপনের জন্য `.env` থেকে লোড ও ভ্যালিডেট করা `DATABASE_URL` পাস করে।

---

### ৩. `drizzle/20261227161911_regular_spencer_smythe/` — Initial Migration

#### কেন এই ফোল্ডার ও ফাইলগুলো তৈরি হয়েছে?

`bun run db:generate` চালানোর পর Drizzle Kit `src/db/schema/users.ts` পড়ে PostgreSQL-এর জন্য আসল SQL কমান্ড (`migration.sql`) এবং বর্তমান schema-র অবস্থা (`snapshot.json`) তৈরি করেছে। এগুলো Git-এ থাকলে যেকোনো পরিবেশে একই টেবিল কাঠামো তৈরি করা যায়।

#### `migration.sql`-এর কোড ও ব্যাখ্যা

```sql
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(256) NOT NULL UNIQUE,
	"phone" varchar(15) UNIQUE
);
```

- **Line 1 (`CREATE TABLE "users" (`)**: ডাটাবেজে `users` নামের নতুন টেবিল তৈরি শুরু করে।
- **Line 2 (`"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY ...`)**: ১ থেকে শুরু হয়ে ১ করে বাড়তে থাকা `users_id_seq` সিকোয়েন্সসহ auto-incrementing Primary Key কলাম তৈরি করে।
- **Line 3 (`"name" varchar(256) NOT NULL,`)**: ২৫৬ অক্ষরের বাধ্যতামূলক `name` কলাম।
- **Line 4 (`"age" integer NOT NULL,`)**: বাধ্যতামূলক `age` কলাম।
- **Line 5 (`"email" varchar(256) NOT NULL UNIQUE,`)**: বাধ্যতামূলক ও অনন্য `email` কলাম।
- **Line 6 (`"phone" varchar(15) UNIQUE`)**: ১৫ অক্ষরের ঐচ্ছিক কিন্তু অনন্য `phone` কলাম।
- **`snapshot.json`**: Drizzle Kit পরবর্তী migration জেনারেট করার সময় আগের schema-র সাথে নতুন schema-র পার্থক্য (diff) বের করার জন্য এই snapshot ব্যবহার করে।

---

### ৪. `package.json` ও `README.md` — Drizzle CLI Scripts

#### কেন যোগ করা হয়েছে?

টার্মিনালে বারবার `bunx drizzle-kit ...` না লিখে ছোট ও মনে রাখার মতো script দিয়ে migration জেনারেট ও অ্যাপ্লাই করার জন্য `package.json`-এ যোগ করা হয়েছে এবং `README.md`-তে আপডেট করা হয়েছে।

#### পরিবর্তিত কোড অংশ

```json
		"db:generate": "drizzle-kit generate",
		"db:migrate": "drizzle-kit migrate",
		"db:push": "drizzle-kit push",
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **`"db:generate": "drizzle-kit generate"`**: `src/db/schema` দেখে `./drizzle` ফোল্ডারে নতুন SQL migration ফাইল তৈরি করে।
- **`"db:migrate": "drizzle-kit migrate"`**: `./drizzle` ফোল্ডারে থাকা migration ফাইলগুলো আসল PostgreSQL ডাটাবেজে চালায় (apply করে)।
- **`"db:push": "drizzle-kit push"`**: migration ফাইল তৈরি না করেই দ্রুত ডেভেলপমেন্টের সময় schema সরাসরি ডাটাবেজে push করে।
