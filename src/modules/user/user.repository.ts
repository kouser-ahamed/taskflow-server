import { eq } from "drizzle-orm"
import { db } from "../../db/index.js"
import { type NewUser, usersTable } from "../../db/schema/users"

export const findAll = () => {
	return db.select().from(usersTable)
}

export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))
	return user
}

export const findByEmail = async (email: string) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email))
	return user
}

export const createUser = async (data: NewUser) => {
	const [user] = await db.insert(usersTable).values(data).returning()
	if (!user) {
		throw new Error("User creation failed")
	}
	return user
}

export const updateUser = async (id: number, data: Partial<NewUser>) => {
	const [user] = await db
		.update(usersTable)
		.set(data)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User update failed")
	}
	return user
}

export const deleteUser = async (id: number) => {
	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning()
	if (!user) {
		throw new Error("User deletion failed")
	}
	return user
}
