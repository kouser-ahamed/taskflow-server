# Express 5 + TypeScript Project Setup Guide (Ubuntu / Latest Versions)

একদম শুরু থেকে **Express 5 + TypeScript** দিয়ে (latest package versions-সহ) নতুন একটি backend project setup করার step-by-step গাইড। সব command **Ubuntu (Bash Terminal)**-এর জন্য সাজানো হয়েছে।

> **কোন Terminal ব্যবহার করবে?**
> - **Ubuntu System Terminal (`Ctrl + Alt + T`):** একদম শুরু থেকে নতুন folder তৈরি ও setup করার জন্য এটাই ব্যবহার করতে পারো। (পরে `code .` দিলে VS Code-এ খুলে যাবে।)
> - **VS Code Integrated Terminal (``Ctrl + ` ``):** যদি আগে থেকেই VS Code খোলা থাকে, তাহলে VS Code-এর ভেতরের Ubuntu Bash terminal-এও এই সবগুলো command হুবহু চালাতে পারবে।

---

## ১. Project Folder তৈরি ও Initialize করা (Ubuntu Terminal)

প্রথমে Ubuntu Terminal (`Ctrl + Alt + T`) খুলে নতুন folder তৈরি করো এবং `package.json` বানাও (`npm init -y` দিলে বাড়তি `index.ts` বা `"type": "module"` যোগ হয় না):

```bash
mkdir my-project
cd my-project
npm init -y
```

---

## Bun Install করা (যদি আগে থেকে Install করা না থাকে)

```bash
curl -fsSL https://bun.com/install | bash
source ~/.bashrc
```

---

## ২. Main Dependencies Install করা (Latest)

```bash
bun add express cors cookie-parser dotenv pg zod
bun add -E drizzle-orm@rc
```

---

## ৩. TypeScript এবং Dev Dependencies Install করা (Latest)

```bash
bun add -d typescript tsx @types/node @types/express @types/cors @types/cookie-parser @biomejs/biome @types/pg
bun add -d -E drizzle-kit@rc
```

---

## ৪. `tsconfig.json` তৈরি ও কনফিগার করা

Ubuntu Terminal-এ নিচের command-টি একসাথে চালালেই exact `tsconfig.json` ফাইল তৈরি হয়ে যাবে:

```bash
cat << 'EOF' > tsconfig.json
{
	"compilerOptions": {
		"target": "esnext",
		"module": "nodenext",
		"types": ["node"],
		"outDir": "./dist",
		"rootDir": ".",

		"strict": true,
		"noUncheckedIndexedAccess": true,
		"exactOptionalPropertyTypes": true,
		"isolatedModules": true,
		"noUncheckedSideEffectImports": true,
		"moduleDetection": "force",
		"skipLibCheck": true
	},
	"include": ["src/**/*", "drizzle.config.ts"],
	"exclude": ["node_modules", "dist"]
}
EOF
```

---

## Biome Initialize করা (`biome.json` তৈরি)

```bash
bunx biome init
```

---

## ৫. `.env`, `.env.example` এবং `.gitignore` তৈরি করা

```bash
echo "PORT=9000" > .env.example
cp .env.example .env
printf "node_modules\ndist\n.env\n" > .gitignore
```

---

## ৬. `src` Folder তৈরি করা ও VS Code-এ খোলা

```bash
mkdir src
code .
```

_(যদি আগে থেকেই VS Code-এর terminal-এ থাকো, তাহলে `code .` দেওয়ার দরকার নেই।)_

---

## ৭. `package.json`-এ `scripts` যোগ করা

VS Code-এ `package.json` খুলে `"scripts"` অংশে নিচের script-গুলো যোগ করো:

```json
"scripts": {
  "dev": "tsx watch src/server.ts",
  "typecheck": "tsc --noEmit",
  "db:generate": "drizzle-kit generate",
  "db:migrate": "drizzle-kit migrate",
  "db:push": "drizzle-kit push",
  "db:studio": "drizzle-kit studio",
  "check": "biome check .",
  "check:write": "biome check --write .",
  "lint": "biome lint",
  "format": "biome format --write"
}
```

---

## ৮. Server Run করা (VS Code Terminal বা Ubuntu Terminal)

`src/server.ts` ও তোমার প্রয়োজনীয় code লেখার পর development server চালাতে VS Code Terminal (``Ctrl + ` ``) অথবা Ubuntu Terminal-এ চালাও:

```bash
bun run dev
```

কোড format ও lint check/fix করতে চালাও:

```bash
bun run check
bun run check:write
```

_(যদি `bun`-এর বদলে `npm` ব্যবহার করতে চাও, তবে `bun add` এর জায়গায় `npm install`, `bun add -d` এর জায়গায় `npm install -D`, এবং `bun run dev` এর জায়গায় `npm run dev` লিখবে।)_
