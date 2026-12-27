# Commit: `chore: add README package sync rule to AGENTS.md`

## Part 1: English Version

This document explains the purpose and every line of the new rule added to `AGENTS.md` (Section 5: `Keep README.md Package Install Commands Updated`).

---

### Summary of Changes

1. **`AGENTS.md`**: Added a mandatory rule requiring `README.md` install commands to be updated immediately whenever any package is installed or removed.

---

### 1. `AGENTS.md` — Section 5 (`Keep README.md Package Install Commands Updated`)

#### File Purpose

As a project grows, new packages (`zod`, `drizzle-orm`, `jsonwebtoken`, etc.) are added to `package.json`. Without updating `README.md`, the setup guide becomes outdated. This rule ensures `README.md` always reflects the exact `bun add` and `bun add -d` commands so anyone setting up the project from scratch can install all required packages with one copy-paste.

#### Added Content

```markdown
---

## 5. Keep `README.md` Package Install Commands Updated

- Whenever any new package is installed or removed (in `package.json`), immediately update [`README.md`](README.md) with the corresponding install command:
  - Add runtime dependencies (`dependencies`) to the `bun add ...` command under **Step ২ (Main Dependencies Install করা)**.
  - Add development dependencies (`devDependencies`) to the `bun add -d ...` command under **Step ৩ (TypeScript এবং Dev Dependencies Install করা)**.
- Keep the commands accurate so anyone setting up the project from scratch can copy and run them to install all required packages.
```

#### Line-by-Line Explanation

- **Line 56 (`---`)**: Markdown horizontal rule separating Section 5 from Section 4 (`4. Commit & Verification Rules`).
- **Line 58 (`## 5. Keep README.md Package Install Commands Updated`)**: Section heading clearly stating the requirement to keep `README.md` install commands synchronized.
- **Line 60 (`- Whenever any new package is installed or removed ...`)**: Core rule mandating an immediate update to `README.md` whenever `package.json` changes.
- **Line 61 (`- Add runtime dependencies ...`)**: Directs runtime `dependencies` (e.g., `express`, `zod`) to be added to the `bun add ...` command under **Step ২**.
- **Line 62 (`- Add development dependencies ...`)**: Directs `devDependencies` (e.g., `@types/...`, `tsx`, `eslint`) to be added to the `bun add -d ...` command under **Step ৩**.
- **Line 63 (`- Keep the commands accurate ...`)**: States the goal—ensuring anyone bootstrapping the project from scratch can copy and run the exact commands.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `AGENTS.md`-এ যোগ করা নতুন নিয়ম (Section 5: `Keep README.md Package Install Commands Updated`)-এর উদ্দেশ্য এবং প্রতিটি লাইন বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`AGENTS.md`**: প্রজেক্টে নতুন কোনো package ইন্সটল বা রিমুভ করলে সাথে সাথে `README.md`-এর install command আপডেট করার বাধ্যতামূলক নিয়ম যোগ করা হয়েছে।

---

### ১. `AGENTS.md` — Section 5 (`Keep README.md Package Install Commands Updated`)

#### কেন এই অংশটি যোগ করা হয়েছে?

প্রজেক্টে কাজ করার সময় নতুন নতুন package (`zod`, `drizzle-orm`, `jsonwebtoken` ইত্যাদি) ইন্সটল করা হয়। সেগুলো শুধু `package.json`-এ থাকলে গাইড হিসেবে `README.md` পুরোনো হয়ে যায়। এই নিয়মের ফলে যেকোনো নতুন package যোগ হওয়ার সাথে সাথে `README.md`-এর `bun add` ও `bun add -d` কমান্ড আপডেট থাকবে, যাতে ভবিষ্যতে কেউ একদম শুরু থেকে প্রজেক্ট সেটআপ করলে ওই কমান্ডগুলো চালিয়েই সব package ইন্সটল করতে পারে।

#### যোগ করা কোড/কনটেন্ট

```markdown
---

## 5. Keep `README.md` Package Install Commands Updated

- Whenever any new package is installed or removed (in `package.json`), immediately update [`README.md`](README.md) with the corresponding install command:
  - Add runtime dependencies (`dependencies`) to the `bun add ...` command under **Step ২ (Main Dependencies Install করা)**.
  - Add development dependencies (`devDependencies`) to the `bun add -d ...` command under **Step ৩ (TypeScript এবং Dev Dependencies Install করা)**.
- Keep the commands accurate so anyone setting up the project from scratch can copy and run them to install all required packages.
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 56 (`---`)**: আগের সেকশন (`4. Commit & Verification Rules`) থেকে নতুন সেকশনকে ভিজ্যুয়ালি আলাদা করার জন্য Markdown horizontal rule ব্যবহার করা হয়েছে।
- **Line 58 (`## 5. Keep README.md Package Install Commands Updated`)**: ৫ নম্বর নিয়মের শিরোনাম, যা নির্দেশ করে যে `README.md`-এর package install কমান্ডগুলো সবসময় হালনাগাদ রাখতে হবে।
- **Line 60 (`- Whenever any new package is installed or removed ...`)**: যখনই `package.json`-এ কোনো নতুন package যোগ বা বাদ দেওয়া হবে, তখনই দেরি না করে [`README.md`](README.md)-এ সেই package-এর install কমান্ড আপডেট করার মূল নির্দেশ।
- **Line 61 (`- Add runtime dependencies ...`)**: মূল runtime package (`dependencies`, যেমন `express`, `zod`, `prisma`) যোগ করলে সেগুলো `README.md`-এর **Step ২**-এর `bun add ...` কমান্ডের মধ্যে যুক্ত করার নিয়ম।
- **Line 62 (`- Add development dependencies ...`)**: শুধু development-এর সময় প্রয়োজনীয় package (`devDependencies`, যেমন `@types/...`, `tsx`, `eslint`) যোগ করলে সেগুলো `README.md`-এর **Step ৩**-এর `bun add -d ...` কমান্ডের মধ্যে যুক্ত করার নিয়ম।
- **Line 63 (`- Keep the commands accurate ...`)**: নিয়মটির মূল উদ্দেশ্য স্পষ্ট করা হয়েছে—যাতে পরবর্তীতে যে কেউ শুরু থেকে প্রজেক্ট সেটআপ করতে চাইলে সরাসরি `README.md`-এর কমান্ড কপি করে চালিয়েই সব প্রয়োজনীয় package ইন্সটল করতে পারে।
