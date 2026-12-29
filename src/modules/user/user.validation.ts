import { z } from "zod"

export const CreateUserSchema = z.object({
	name: z
		.string({ error: "Name must be text, 1-255 characters" })
		.trim()
		.min(1)
		.max(255),
	age: z.int({ error: "Age must be a non-negative integer" }).min(0),
	email: z
		.email({ error: "Email must be a valid email address" })
		.max(255)
		.toLowerCase(),
	phone: z
		.string({ error: "Phone must be a valid phone number" })
		.trim()
		.max(15)
		.regex(/^\+?[0-9]\d{1,14}$/)
		.optional(),
})

export const UpdateUserSchema = CreateUserSchema.exactPartial().refine(
	(data) => Object.keys(data).length > 0,
	{ message: "At least one field must be provided for update" },
)

export type CreateUserInputType = z.infer<typeof CreateUserSchema>

export type UpdateUserInputType = z.infer<typeof UpdateUserSchema>
