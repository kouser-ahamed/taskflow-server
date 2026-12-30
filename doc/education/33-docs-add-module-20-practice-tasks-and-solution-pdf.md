# Commit: `docs: add Module 20 practice tasks and solution PDF`

## Part 1: English Version

This document records adding the Module 20 practice task sheet and its complete solution PDF inside `doc/task/`.

---

### Summary of Changes

1. **`doc/task/Module-20-Practice-Tasks.pdf`**: Original Module 20 practice task sheet (Tasks 1–6).
2. **`doc/task/Module-20-Practice-Tasks-Solution.pdf`**: Complete, formatted 4-page solution PDF covering Tasks 1–6 with verified code, output tables, and explanations.

---

### 1. `doc/task/` — Module 20 Practice Tasks & Solution

- **`Module-20-Practice-Tasks.pdf`**: Reference PDF containing Tasks 1–6 for `sendResponse`, Zod validation (`z.int()`, `.partial()` vs `.exactPartial()`, `z.url()`), and middleware execution order.
- **`Module-20-Practice-Tasks-Solution.pdf`**: Summarizes the solutions for all 6 tasks:
  - **Task 1**: `sendResponse` implementation across `getAllUsers`, `getUserById`, `updateUser`, and `deleteUser`.
  - **Task 2**: `z.int().min(0)` test results for `[25, "25", 25.5, -1, 0]`.
  - **Task 3**: `.partial()` vs `.exactPartial()` comparison (`{ age: undefined }` passes `.partial()` only).
  - **Task 4**: Middleware-before-controller execution order and `.toLowerCase()` sanitization log check.
  - **Task 5**: `.min(2)` Bengali error rule vs database `NOT NULL` constraint behavior.
  - **Task 6**: `z.url()` validation (`https://example.com` passes, `example.com` fails without scheme).

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `doc/task/` ফোল্ডারে Module 20-এর practice task শিট এবং এর সম্পূর্ণ সলিউশন PDF যোগ করার বিষয়টি নথিভুক্ত করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`doc/task/Module-20-Practice-Tasks.pdf`**: Module 20-এর মূল প্র্যাকটিস টাস্ক শিট (Tasks 1–6)।
2. **`doc/task/Module-20-Practice-Tasks-Solution.pdf`**: Tasks 1–6-এর যাচাইকৃত কোড, আউটপুট টেবিল ও ব্যাখ্যাসহ ৪ পৃষ্ঠার সম্পূর্ণ সলিউশন PDF।

---

### ১. `doc/task/` — Module 20 Practice Tasks ও Solution

- **`Module-20-Practice-Tasks.pdf`**: `sendResponse`, Zod ভ্যালিডেশন (`z.int()`, `.partial()` বনাম `.exactPartial()`, `z.url()`), এবং মিডলওয়্যার অর্ডার নিয়ে Tasks 1–6-এর প্রশ্নপত্র।
- **`Module-20-Practice-Tasks-Solution.pdf`**: ৬টি টাস্কের পূর্ণ সমাধান:
  - **Task 1**: `getAllUsers`, `getUserById`, `updateUser`, ও `deleteUser`-এ `sendResponse` ব্যবহার।
  - **Task 2**: `[25, "25", 25.5, -1, 0]` ইনপুটে `z.int().min(0)`-এর আউটপুট ও ব্যাখ্যা।
  - **Task 3**: `.partial()` বনাম `.exactPartial()` তুলনা (`{ age: undefined }` শুধু `.partial()`-এ পাস করে)।
  - **Task 4**: কন্ট্রোলারের আগে মিডলওয়্যার চলা এবং `.toLowerCase()`-এর লগ যাচাই।
  - **Task 5**: `.min(2)` বাংলা এরর রুল বনাম ডাটাবেজ `NOT NULL` constraint-এর আচরণ।
  - **Task 6**: `z.url()` ভ্যালিডেশন (`https://example.com` পাস করে, protocol ছাড়া `example.com` ব্যর্থ হয়)।
