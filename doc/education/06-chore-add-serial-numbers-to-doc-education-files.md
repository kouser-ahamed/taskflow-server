# Commit: `chore: add serial numbers to doc education files`

## Part 1: English Version

This document explains adding sequential serial prefixes (`01-`, `02-`, `03-`, ...) to all files in `doc/education/` and updating `AGENTS.md` to enforce this naming convention going forward.

---

### Summary of Changes

1. **`AGENTS.md`**: Added the zero-padded sequential serial number prefix rule (`01-`, `02-`, ...) for `doc/education/` filenames and updated the reference file link.
2. **`doc/education/` file renames**: Renamed the 5 existing documentation files with `01-` through `05-` prefixes in chronological commit order.
3. **`doc/education/06-chore-add-serial-numbers-to-doc-education-files.md`**: Added the `06-` documentation file for this commit.

---

### 1. `AGENTS.md` — Serial Number Naming Rule

#### File Purpose

Without numeric prefixes, files in `doc/education/` sort alphabetically (`chore-...` before `feat-...`), making it hard to tell the chronological order of commits. Prefixing with `01-`, `02-`, `03-`, ... keeps the folder sorted chronologically from day one.

#### Modified Content

```markdown
### File Location & Naming

- **Folder:** `doc/education/`
- **Filename:** Prefix with a zero-padded sequential serial number (`01-`, `02-`, `03-`, ...) followed by the slugified commit message. Check existing files in `doc/education/` and use the next serial number in order.  
  Example: If the last file is `05-...` and the commit message is `feat: add user authentication`, the filename must be:  
  `doc/education/06-feat-add-user-authentication.md`
- **Reference Format:** See [`doc/education/01-feat-setup-express-app-server-env-and-gitignore.md`](doc/education/01-feat-setup-express-app-server-env-and-gitignore.md)
```

#### Line-by-Line Explanation

- **Lines 13–16 (`- **Filename:** Prefix with a zero-padded sequential serial number...`)**: Instructs checking the latest serial number in `doc/education/` and incrementing it (`01-`, `02-`, ...) before appending the slugified commit message.
- **Line 17 (`- **Reference Format:** ...`)**: Updates the reference link to the renamed `01-feat-setup-express-app-server-env-and-gitignore.md` file.

---

### 2. Rename Order of `doc/education/` Files

Ordered chronologically by Git commit history:

1. `01-feat-setup-express-app-server-env-and-gitignore.md`
2. `02-chore-add-agents-md-documentation-rules.md`
3. `03-chore-add-readme-package-sync-rule-to-agents.md`
4. `04-chore-setup-biome-linter-and-formatter.md`
5. `05-chore-update-biome-semicolons-and-scripts.md`
6. `06-chore-add-serial-numbers-to-doc-education-files.md` (this commit)

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `doc/education/` ফোল্ডারের সব ফাইলে ক্রমিক নম্বর (`01-`, `02-`, `03-`, ...) যোগ করা এবং `AGENTS.md`-এ ভবিষ্যতের প্রতিটি ফাইলের জন্য একই serial numbering নিয়ম সেট করার বিষয়টি ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`AGENTS.md`**: `doc/education/`-এর ফাইলের নামের শুরুতে zero-padded serial number (`01-`, `02-`, ...) ব্যবহার করার নিয়ম যোগ করা হয়েছে এবং রেফারেন্স লিংক আপডেট করা হয়েছে।
2. **`doc/education/` ফাইল rename**: আগের ৫টি ডকুমেন্টেশন ফাইলকে commit-এর ক্রম অনুযায়ী `01-` থেকে `05-` prefix দিয়ে rename করা হয়েছে।
3. **`doc/education/06-chore-add-serial-numbers-to-doc-education-files.md`**: এই commit-এর জন্য `06-` নম্বরযুক্ত ডকুমেন্টেশন ফাইল তৈরি করা হয়েছে।

---

### ১. `AGENTS.md` — Serial Number Naming Rule

#### কেন এই নিয়মটি যোগ করা হয়েছে?

`doc/education/` ফোল্ডারে অনেকগুলো ফাইল তৈরি হলে ফাইলের নাম alphabetical order-এ (যেমন `chore-...` আগে, `feat-...` পরে) সাজানো হয়ে যায়, ফলে কোন কাজটি আগে এবং কোনটি পরে হয়েছে তা বোঝা কঠিন হয়। শুরুতে `01-`, `02-`, `03-` এভাবে serial number দিলে ফোল্ডারটি সবসময় প্রথম দিন থেকে সর্বশেষ commit পর্যন্ত সঠিক ক্রমে সাজানো থাকবে।

#### পরিবর্তিত কোড অংশ

```markdown
### File Location & Naming

- **Folder:** `doc/education/`
- **Filename:** Prefix with a zero-padded sequential serial number (`01-`, `02-`, `03-`, ...) followed by the slugified commit message. Check existing files in `doc/education/` and use the next serial number in order.  
  Example: If the last file is `05-...` and the commit message is `feat: add user authentication`, the filename must be:  
  `doc/education/06-feat-add-user-authentication.md`
- **Reference Format:** See [`doc/education/01-feat-setup-express-app-server-env-and-gitignore.md`](doc/education/01-feat-setup-express-app-server-env-and-gitignore.md)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 13–16 (`- **Filename:** Prefix with a zero-padded sequential serial number...`)**: নতুন কোনো ডকুমেন্ট তৈরি করার আগে `doc/education/` ফোল্ডারের শেষ নম্বর দেখে তার পরের নম্বর (`01-`, `02-`, ... এভাবে দুই অঙ্কের zero-padded prefix) যোগ করে slugified commit message বসাতে বলা হয়েছে।
- **Line 17 (`- **Reference Format:** ...`)**: প্রথম ফাইলের নতুন নাম `01-feat-setup-express-app-server-env-and-gitignore.md` অনুযায়ী রেফারেন্স লিংক আপডেট করা হয়েছে।

---

### ২. `doc/education/` ফাইলগুলোর Rename ক্রম

Git commit-এর সময়কাল অনুযায়ী ফাইলগুলোকে নিচের ক্রমে সাজানো হয়েছে:

1. `01-feat-setup-express-app-server-env-and-gitignore.md`
2. `02-chore-add-agents-md-documentation-rules.md`
3. `03-chore-add-readme-package-sync-rule-to-agents.md`
4. `04-chore-setup-biome-linter-and-formatter.md`
5. `05-chore-update-biome-semicolons-and-scripts.md`
6. `06-chore-add-serial-numbers-to-doc-education-files.md` (এই commit)
