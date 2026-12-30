import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core"
import { usersTable } from "@/db/schema/users"

export const todoStatusEnum = pgEnum("todo_status", [
	"pending",
	"in_progress",
	"completed",
])

export const todoPriorityEnum = pgEnum("todo_priority", [
	"low",
	"medium",
	"high",
])

export const todosTable = pgTable(
	"todos",
	{
		id: integer().primaryKey().generatedAlwaysAsIdentity(),
		userId: integer("user_id")
			.notNull()
			.references(() => usersTable.id, { onDelete: "cascade" }),
		title: varchar({ length: 256 }).notNull(),
		description: text(),
		status: todoStatusEnum().default("pending").notNull(),
		priority: todoPriorityEnum().default("medium").notNull(),
		isDone: boolean("is_done").default(false).notNull(),
		dueDate: timestamp("due_date", { withTimezone: true }),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
	},
	(table) => [
		index("todos_user_id_idx").on(table.userId),
		index("todos_status_idx").on(table.status),
		index("todos_due_date_idx").on(table.dueDate),
	],
)

export type Todo = typeof todosTable.$inferSelect
export type NewTodo = typeof todosTable.$inferInsert
export type TodoPriority = (typeof todoPriorityEnum.enumValues)[number]
