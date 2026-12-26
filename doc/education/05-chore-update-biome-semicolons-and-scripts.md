# Commit: `chore: update biome semicolons and scripts`

এই ডকুমেন্টে `biome.json`-এ `"semicolons": "asNeeded"` যোগ করা, `package.json`-এ `lint` ও `format` স্ক্রিপ্ট যুক্ত করা এবং `bun run check:write` চালানোর ফলে প্রজেক্টের ফাইলগুলোতে যে পরিবর্তন এসেছে তা বিস্তারিতভাবে ব্যাখ্যা করা হয়েছে।

---

## এই কমিটে যা যা করা হয়েছে (Summary)

1. **`biome.json`**: JavaScript/TypeScript ফরম্যাটারে `"semicolons": "asNeeded"` নিয়ম যোগ করা হয়েছে।
2. **`src/config/env.ts`, `src/app.ts`, `src/server.ts`**: নতুন নিয়ম অনুযায়ী অপ্রয়োজনীয় semicolon (`;`) সরিয়ে ফাইলগুলো ফরম্যাট করা হয়েছে।
3. **`package.json`**: আলাদাভাবে lint ও format চালানোর জন্য `"lint"` এবং `"format"` স্ক্রিপ্ট যোগ করা হয়েছে।
4. **`README.md`**: Step ৭-এর `"scripts"` উদাহরণে নতুন `lint` ও `format` স্ক্রিপ্ট দুটি যোগ করা হয়েছে।

---

## ১. `biome.json` — Semicolons Rule আপডেট

### কেন পরিবর্তন করা হয়েছে?

ডিফল্টভাবে Biome প্রতিটি স্টেটমেন্টের শেষে semicolon (`;`) রাখে। `"semicolons": "asNeeded"` সেট করার ফলে শুধু যেখানে JavaScript সিনট্যাক্সের জন্য অপরিহার্য সেখানেই semicolon থাকবে, বাকি জায়গায় কোড আরও পরিচ্ছন্ন দেখাবে।

### পরিবর্তিত কোড অংশ

```json
	"javascript": {
		"formatter": {
			"quoteStyle": "double",
			"semicolons": "asNeeded"
		}
	},
```

### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 23 (`"quoteStyle": "double",`)**: JS/TS ফাইলে স্ট্রিংয়ের জন্য double quote ব্যবহার নিশ্চিত করে।
- **Line 24 (`"semicolons": "asNeeded"`)**: স্টেটমেন্টের শেষে অপ্রয়োজনীয় semicolon বাদ দেয় (ASI—Automatic Semicolon Insertion নিরাপদ থাকলে semicolon রাখে না)।

---

## ২. `src/config/env.ts`, `src/app.ts`, `src/server.ts` — Semicolon-free Formatting

### কেন পরিবর্তন হয়েছে?

`bun run check:write` চালানোর পর `biome.json`-এর নতুন `"semicolons": "asNeeded"` নিয়ম অনুযায়ী এই তিনটি ফাইলের স্টেটমেন্ট শেষের অপ্রয়োজনীয় `;` সরানো হয়েছে। কোডের লজিক বা কার্যকারিতায় কোনো পরিবর্তন আসেনি।

---

## ৩. `package.json` — `lint` ও `format` Scripts

### কেন যোগ করা হয়েছে?

সবসময় `check` বা `check:write` দিয়ে একসাথে সব না চালিয়ে, প্রয়োজন অনুযায়ী শুধু lint বা শুধু format আলাদাভাবে চালানোর সুবিধার্থে এই দুটি স্ক্রিপ্ট যোগ করা হয়েছে।

### পরিবর্তিত কোড অংশ

```json
	"scripts": {
		"test": "echo \"Error: no test specified\" && exit 1",
		"dev": "tsx watch src/server.ts",
		"check": "biome check .",
		"check:write": "biome check --write .",
		"lint": "biome lint",
		"format": "biome format --write"
	},
```

### লাইন-বাই-লাইন ব্যাখ্যা

- **Line 11 (`"lint": "biome lint",`)**: প্রজেক্টের ফাইলগুলোতে শুধু lint rule চেক করে (কোড ফরম্যাট করে না)।
- **Line 12 (`"format": "biome format --write"`)**: প্রজেক্টের ফাইলগুলোতে শুধু কোড ফরম্যাটিং (`biome.json` অনুযায়ী tab ও semicolon নিয়ম) প্রয়োগ করে ও সেভ করে।

---

## ৪. `README.md` — Scripts ডকুমেন্টেশন আপডেট

- **Step ৭**: `package.json`-এর `"scripts"` অংশের সাথে মিল রেখে `"lint": "biome lint"` এবং `"format": "biome format --write"` উদাহরণে যুক্ত করা হয়েছে।
