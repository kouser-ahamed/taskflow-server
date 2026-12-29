import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z.string().trim().min(1).max(255),
	age: z.int().min(0),
	email: z.email().max(255).toLowerCase(),
	phone: z
		.string()
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export type UserInput = z.infer<typeof CreateUserSchema>
