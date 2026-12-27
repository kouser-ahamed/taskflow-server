// ==================== 1. Insert 3 Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const insertedUsers = await db
// 			.insert(userTable)
// 			.values([
// 				{
// 					name: "Kouser Ahamed",
// 					age: 24,
// 					email: "kouser@example.com",
// 					phone: "01711111111",
// 				},
// 				{
// 					name: "Rahim Uddin",
// 					age: 26,
// 					email: "rahim@example.com",
// 					phone: "01822222222",
// 				},
// 				{
// 					name: "Karim Hasan",
// 					age: 22,
// 					email: "karim@example.com",
// 					phone: "01933333333",
// 				},
// 			])
// 			.returning()
//
// 		console.log("3 users inserted successfully:", insertedUsers)
// 	} catch (error) {
// 		console.error("Failed to insert users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 2. Get All Users ====================
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const users = await db.select().from(userTable)
// 		console.log("All users:", users)
// 	} catch (error) {
// 		console.error("Failed to fetch users:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()

// ==================== 3. Update User Age by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"
//
// const main = async () => {
// 	try {
// 		const updatedUser = await db
// 			.update(userTable)
// 			.set({ age: 25 })
// 			.where(eq(userTable.email, "kouser@example.com"))
// 			.returning()
//
// 		console.log("User updated successfully:", updatedUser)
// 	} catch (error) {
// 		console.error("Failed to update user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }
//
// main()

// ==================== 4. Delete Last User by Email ====================
// import { eq } from "drizzle-orm"
// import { db } from "./db/index"
// import { userTable } from "./db/schema/users"

// const main = async () => {
// 	try {
// 		const deletedUser = await db
// 			.delete(userTable)
// 			.where(eq(userTable.email, "karim@example.com"))
// 			.returning()

// 		console.log("User deleted successfully:", deletedUser)
// 	} catch (error) {
// 		console.error("Failed to delete user:", error)
// 		process.exitCode = 1
// 	} finally {
// 		await db.$client.end()
// 	}
// }

// main()

