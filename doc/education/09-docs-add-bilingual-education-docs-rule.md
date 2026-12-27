# Commit: `docs: require english and bengali versions in education docs`

## Part 1: English Version

This document explains updating `AGENTS.md` to require both an **English Version** (first) and a **Bengali Version** (second) in every `doc/education/` file, as well as adding the English version to all existing `doc/education/` files (`01-` through `08-`).

---

### Summary of Changes

1. **`AGENTS.md`**: Updated Section 3 (`File & Code Explanation Format`) to mandate **Part 1 — English Version** first, followed by **Part 2 — Bengali Version (`বাংলা ভার্সন`)** inside every `doc/education/` file.
2. **`doc/education/01-*.md` through `08-*.md`**: Added complete English versions at the top of all 8 existing educational documentation files.

---

### 1. `AGENTS.md` — Bilingual Documentation Format Rule

#### File Purpose

Ensures that every educational document in `doc/education/` is accessible in both English (first) and Bengali (second) with equal line-by-line detail.

#### Modified Content

```markdown
## 3. File & Code Explanation Format

Write the educational documentation in **two complete sections inside the same file — English Version first, followed by the Bengali Version** (keeping technical terms in English). Both versions must be equally thorough and accurate so **both the file's purpose and every part of its code** are explained:

1. **Part 1 — English Version** (first in the file)
2. **Part 2 — Bengali Version (`বাংলা ভার্সন`)** (immediately after the English version, separated by `---`)
```

#### Line-by-Line Explanation

- **Lines 37–39**: Requires both English and Bengali sections inside the same `.md` file, with English first and Bengali second, both covering file purpose and line-by-line code explanations.
- **Lines 41–42**: Defines the exact ordering: `Part 1 — English Version` at the top, followed by `---` and `Part 2 — Bengali Version (বাংলা ভার্সন)`.

---

### 2. Existing `doc/education/` Files Updated (`01-` to `08-`)

- Added **Part 1: English Version** to all 8 existing files (`01-` through `08-`) while preserving the full **Part 2: বাংলা ভার্সন (Bengali Version)** below `---`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `AGENTS.md`-এ প্রতিটি `doc/education/` ফাইলের শুরুতে **English Version** এবং তারপর **Bengali Version** রাখার নিয়ম যোগ করা এবং আগের সব `doc/education/` ফাইলে (`01-` থেকে `08-`) ইংরেজি ভার্সন যুক্ত করার বিষয়টি ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`AGENTS.md`**: Section 3 (`File & Code Explanation Format`)-এ বাধ্যতামূলকভাবে প্রথমে **Part 1 — English Version** এবং পরে **Part 2 — Bengali Version (`বাংলা ভার্সন`)** লেখার নিয়ম যোগ করা হয়েছে।
2. **`doc/education/01-*.md` থেকে `08-*.md`**: আগের ৮টি ডকুমেন্টেশন ফাইলের শুরুতে সম্পূর্ণ ইংরেজি ভার্সন যোগ করা হয়েছে।

---

### ১. `AGENTS.md` — Bilingual Documentation Format Rule

#### কেন এই নিয়মটি আপডেট করা হয়েছে?

`doc/education/` ফোল্ডারের প্রতিটি ফাইল যেন আন্তর্জাতিক মানের ইংরেজিতেও পড়া যায় এবং পাশাপাশি সহজ বাংলাতেও প্রতিটি লাইন বোঝা যায়—সেজন্য একই ফাইলের ভেতর প্রথমে ইংরেজি ভার্সন ও পরে বাংলা ভার্সন রাখার নিয়ম বাধ্যতামূলক করা হয়েছে।

#### পরিবর্তিত কোড অংশ

```markdown
## 3. File & Code Explanation Format

Write the educational documentation in **two complete sections inside the same file — English Version first, followed by the Bengali Version** (keeping technical terms in English). Both versions must be equally thorough and accurate so **both the file's purpose and every part of its code** are explained:

1. **Part 1 — English Version** (first in the file)
2. **Part 2 — Bengali Version (`বাংলা ভার্সন`)** (immediately after the English version, separated by `---`)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 37–39**: একই `.md` ফাইলের ভেতরে ইংরেজি ও বাংলা দুটি সম্পূর্ণ সেকশন রাখার নির্দেশ—যেখানে দুটোতেই ফাইলের উদ্দেশ্য ও প্রতিটি লাইনের কোড ব্যাখ্যা সমানভাবে থাকতে হবে।
- **Lines 41–42**: ফাইল সাজানোর ক্রম নির্ধারণ করে—শুরুতে `Part 1 — English Version`, তারপর `---`, এবং এরপর `Part 2 — Bengali Version (বাংলা ভার্সন)`।

---

### ২. আগের `doc/education/` ফাইলগুলোতে আপডেট (`01-` থেকে `08-`)

- `01-` থেকে `08-` পর্যন্ত সবগুলো ফাইলের শুরুতে **Part 1: English Version** যোগ করা হয়েছে এবং নিচে `---`-এর পর সম্পূর্ণ **Part 2: বাংলা ভার্সন (Bengali Version)** রাখা হয়েছে।
