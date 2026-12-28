# Commit: `refactor: mount modular userRoutes in src/app.ts`

## Part 1: English Version

This document explains refactoring `src/app.ts` to remove the temporary inline `/api/users` route handlers and mount the modular `userRoutes` router at `/api/users`.

---

### Summary of Changes

1. **`src/app.ts`**:
   - Removed inline `GET /api/users`, `POST /api/users`, and `GET /api/users/:id` handlers along with unused `eq`, `db`, and `usersTable` imports.
   - Imported `userRoutes` from `./modules/user/user.routes` and mounted it with `app.use("/api/users", userRoutes)`.

---

### 1. `src/app.ts` — Mounting Modular User Routes

#### File Purpose

Keeps `app.ts` focused on global middleware, root health check, and mounting feature routers, while delegating user-specific HTTP handling to `user.routes.ts` → `user.controller.ts` → `user.service.ts` → `user.repository.ts`.

#### Full Code

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { userRoutes } from "./modules/user/user.routes"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})

app.use("/api/users", userRoutes)
```

#### Line-by-Line Explanation

- **Lines 1–3**: Imports `cookieParser`, `cors`, and `express` (with `Request` and `Response` types).
- **Line 4 (`import { userRoutes } from "./modules/user/user.routes"`)**: Imports the modular user Express `Router` instead of importing `db`, `eq`, and `usersTable` directly into `app.ts`.
- **Lines 6–16**: Initializes `app`, defines `corsOptions` for `http://localhost:3000`, and registers global middlewares (`cors`, `cookieParser`, `express.json`, `express.urlencoded`).
- **Lines 18–24 (`app.get("/", ...)`)**: Root route returning `{ success: true, message: "This is root route", author: "Kouser Ahamed" }`.
- **Line 26 (`app.use("/api/users", userRoutes)`)**: Mounts `userRoutes` under `/api/users`, automatically exposing `POST /api/users`, `GET /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`, and `DELETE /api/users/:id`.

---

## Part 2: বাংলা ভার্সন (Bengali Version)

এই ডকুমেন্টে `src/app.ts` থেকে অস্থায়ী inline `/api/users` route-গুলো সরিয়ে মডিউলার `userRoutes` রাউটারটি `/api/users` পাথে mount করার বিষয়টি বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

### এই কমিটে যা যা করা হয়েছে (Summary)

1. **`src/app.ts`**:
   - অস্থায়ী inline `GET /api/users`, `POST /api/users`, `GET /api/users/:id` হ্যান্ডলার এবং অব্যবহৃত `eq`, `db`, `usersTable` ইম্পোর্ট সরানো হয়েছে।
   - `./modules/user/user.routes` থেকে `userRoutes` ইম্পোর্ট করে `app.use("/api/users", userRoutes)` দিয়ে যুক্ত করা হয়েছে।

---

### ১. `src/app.ts` — মডিউলার User Routes যুক্ত করা

#### কেন এই পরিবর্তন করা হয়েছে?

`app.ts`-কে শুধু global middleware ও রাউটার মাউন্টিংয়ের জন্য পরিষ্কার রাখা হয়েছে, যাতে ইউজার সংক্রান্ত সব কাজ মডিউলার লেয়ার (`user.routes.ts` → `user.controller.ts` → `user.service.ts` → `user.repository.ts`) দিয়ে পরিচালিত হয়।

#### সম্পূর্ণ কোড

```ts
import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { userRoutes } from "./modules/user/user.routes"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})

app.use("/api/users", userRoutes)
```

#### লাইন-বাই-লাইন ব্যাখ্যা

- **Lines 1–3**: `cookieParser`, `cors`, এবং `express` (`Request`, `Response` টাইপসহ) ইম্পোর্ট করা হয়েছে।
- **Line 4 (`import { userRoutes } from "./modules/user/user.routes"`)**: `app.ts`-এ সরাসরি `db`, `eq`, `usersTable` ইম্পোর্ট না করে মডিউলার `userRoutes` ইম্পোর্ট করা হয়েছে।
- **Lines 6–16**: Express `app` তৈরি, `corsOptions` (`http://localhost:3000`) কনফিগার এবং global middleware (`cors`, `cookieParser`, `express.json`, `express.urlencoded`) সেটআপ করা হয়েছে।
- **Lines 18–24 (`app.get("/", ...)`)**: Root route, যা সার্ভার চালু আছে কিনা জানাতে JSON রেসপন্স দেয়।
- **Line 26 (`app.use("/api/users", userRoutes)`)**: `/api/users` বেস পাথে `userRoutes` মাউন্ট করা হয়েছে—যার ফলে `POST /api/users`, `GET /api/users`, `GET /api/users/:id`, `PUT /api/users/:id`, এবং `DELETE /api/users/:id` সব endpoint সক্রিয় হয়।
