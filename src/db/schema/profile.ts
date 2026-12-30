import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const profilesTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.unique()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	bio: text(),
	avatarUrl: varchar("avatar_url", { length: 500 }),
	address: varchar({ length: 256 }),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export type Profile = typeof profilesTable.$inferSelect
export type NewProfile = typeof profilesTable.$inferInsert
