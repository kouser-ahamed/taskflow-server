# Commit: `chore: add db:studio script`

## Part 1: English Version

This document explains adding the `"db:studio"` script to `package.json` and updating `README.md` so Drizzle Studio can be launched easily with `bun run db:studio`.

---

### Summary of Changes

1. **`package.json`**: Added `"db:studio": "drizzle-kit studio"` under `"scripts"`.
2. **`README.md`**: Added `"db:studio": "drizzle-kit studio"` to the Step ৭ `"scripts"` example.

---

### 1. `package.json` — `db:studio` Script

#### File Purpose

Provides a short, memorable Bun script (`bun run db:studio`) to open Drizzle Studio (the visual database browser) instead of typing `bunx drizzle-kit studio`.

#### Modified Code

```json
		"db:generate": "drizzle-kit generate",
		"db:migrate": "drizzle-kit migrate",
		"db:push": "drizzle-kit push",
		"db:studio": "drizzle-kit studio",
```

#### Line-by-Line Explanation

- **Line 12 (`"db:studio": "drizzle-kit studio",`)**: Launches Drizzle Studio using `drizzle.config.ts` so you can inspect PostgreSQL tables and data in the browser (`https://local.drizzle.studio`).

---

### 2. `README.md` — Scripts Documentation Update

- **Step ৭**: Added `"db:studio": "drizzle-kit studio"` to the `"scripts"` snippet so the setup guide stays synchronized with `package.json`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `package.json`-এ `"db:studio"` স্ক্রিপ্ট যোগ করা এবং `README.md` আপডেট করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে, যাতে সহজেই `bun run db:studio` দিয়ে Drizzle Studio চালু করা যায়।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`package.json`**: `"scripts"` সেকশনে `"db:studio": "drizzle-kit studio"` যোগ করা হয়েছে।
2. **`README.md`**: Step ৭-এর `"scripts"` উদাহরণে `"db:studio": "drizzle-kit studio"` যুক্ত করা হয়েছে।

---

### ১. `package.json` — `db:studio` Script

#### কেন এই স্ক্রিপ্টটি যোগ করা হয়েছে?

বারবার `bunx drizzle-kit studio` না লিখে সহজভাবে `bun run db:studio` চালিয়ে ব্রাউজারে Drizzle Studio (ভিজ্যুয়াল ডাটাবেজ ব্রাউজার) ওপেন করার জন্য এটি যোগ করা হয়েছে।

#### পরিবর্তিত কোড অংশ

```json
		"db:generate": "drizzle-kit generate",
		"db:migrate": "drizzle-kit migrate",
		"db:push": "drizzle-kit push",
		"db:studio": "drizzle-kit studio",
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 12 (`"db:studio": "drizzle-kit studio",`)**: `drizzle.config.ts` ব্যবহার করে Drizzle Studio চালু করে, যার মাধ্যমে ব্রাউজারে (`https://local.drizzle.studio`) PostgreSQL ডাটাবেজের টেবিল ও ডেটা দেখা ও ম্যানেজ করা যায়।

---

### ২. `README.md` — Scripts ডকুমেন্টেশন আপডেট

- **Step ৭**: `package.json`-এর সাথে মিল রেখে `"scripts"` উদাহরণে `"db:studio": "drizzle-kit studio"` যোগ করা হয়েছে।
