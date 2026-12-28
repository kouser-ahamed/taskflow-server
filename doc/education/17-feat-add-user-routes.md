# Commit: `feat: add user routes`

## Part 1: English Version

This document explains creating `src/modules/user/user.routes.ts` to map HTTP endpoints to `userController` handlers using Express `Router`.

---

### Summary of Changes

1. **`src/modules/user/user.routes.ts`**: Created an Express `Router` (`userRoutes`) defining all CRUD endpoints (`/`, `/:id`) mapped to `userController`.

---

### 1. `src/modules/user/user.routes.ts` — User Express Router

#### File Purpose

Groups all user-related HTTP endpoints in a modular Express `Router` so `app.ts` can mount them cleanly under a single base path (e.g., `/api/users`) instead of cluttering `app.ts` with individual route definitions.

#### Full Code

```ts
import { Router } from "express"
import * as userController from "./user.controller"

export const userRoutes = Router()

userRoutes.post("/", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.put("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### Line-by-Line Explanation

- **Line 1 (`import { Router } from "express"`)**: Imports Express's `Router` factory to create a modular, mountable route handler.
- **Line 2 (`import * as userController from "./user.controller"`)**: Imports all controller handler functions under the `userController` namespace.
- **Line 4 (`export const userRoutes = Router()`)**: Creates and exports the `userRoutes` router instance.
- **Line 6 (`userRoutes.post("/", userController.createUser)`)**: Maps `POST /` (i.e., `POST /api/users` when mounted) to `userController.createUser`.
- **Line 7 (`userRoutes.get("/", userController.getAllUsers)`)**: Maps `GET /` to `userController.getAllUsers`.
- **Line 8 (`userRoutes.get("/:id", userController.getUserById)`)**: Maps `GET /:id` (dynamic route parameter `id`) to `userController.getUserById`.
- **Line 9 (`userRoutes.put("/:id", userController.updateUser)`)**: Maps `PUT /:id` to `userController.updateUser`.
- **Line 10 (`userRoutes.delete("/:id", userController.deleteUser)`)**: Maps `DELETE /:id` to `userController.deleteUser`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/modules/user/user.routes.ts` তৈরি করে Express `Router`-এর মাধ্যমে ইউজার সংক্রান্ত সব HTTP endpoint-কে `userController`-এর সাথে সংযুক্ত করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/modules/user/user.routes.ts`**: Express `Router` (`userRoutes`) তৈরি করে সব CRUD endpoint (`/`, `/:id`) `userController`-এর হ্যান্ডলারগুলোর সাথে যুক্ত করা হয়েছে।

---

### ১. `src/modules/user/user.routes.ts` — User Express Router

#### কেন এই ফাইলটি তৈরি করা হয়েছে?

`app.ts`-এর ভেতরে সব route আলাদাভাবে না লিখে ইউজার সংক্রান্ত সব endpoint একটি আলাদা মডিউলার `Router`-এ গুছিয়ে রাখলে কোড পরিষ্কার থাকে এবং `app.ts`-এ সহজে `/api/users` পাথে mount করা যায়।

#### সম্পূর্ণ কোড

```ts
import { Router } from "express"
import * as userController from "./user.controller"

export const userRoutes = Router()

userRoutes.post("/", userController.createUser)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.put("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 1 (`import { Router } from "express"`)**: মডিউলার রাউটার তৈরি করার জন্য Express থেকে `Router` ইম্পোর্ট করা হয়েছে।
- **Line 2 (`import * as userController from "./user.controller"`)**: `user.controller.ts`-এর সব হ্যান্ডলার ফাংশন `userController` নামে ইম্পোর্ট করা হয়েছে।
- **Line 4 (`export const userRoutes = Router()`)**: একটি নতুন `Router` ইনস্ট্যান্স তৈরি করে `userRoutes` নামে এক্সপোর্ট করা হয়েছে।
- **Line 6 (`userRoutes.post("/", userController.createUser)`)**: `POST /` (mount হলে `POST /api/users`) রিকোয়েস্টকে `userController.createUser`-এ পাঠায়।
- **Line 7 (`userRoutes.get("/", userController.getAllUsers)`)**: `GET /` রিকোয়েস্টকে `userController.getAllUsers`-এ পাঠায়।
- **Line 8 (`userRoutes.get("/:id", userController.getUserById)`)**: `GET /:id` (ডাইনামিক `id` প্যারামিটারসহ) রিকোয়েস্টকে `userController.getUserById`-এ পাঠায়।
- **Line 9 (`userRoutes.put("/:id", userController.updateUser)`)**: `PUT /:id` রিকোয়েস্টকে `userController.updateUser`-এ পাঠায়।
- **Line 10 (`userRoutes.delete("/:id", userController.deleteUser)`)**: `DELETE /:id` রিকোয়েস্টকে `userController.deleteUser`-এ পাঠায়।
