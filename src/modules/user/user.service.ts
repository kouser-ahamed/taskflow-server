import type { NewUser } from "../../db/schema/users"
import * as UserRepository from "./user.repository"
import type { CreateUserInputType } from "./user.validation"

export const getAllUsers = async () => {
	return UserRepository.findAll()
}

export const getUserById = async (id: number) => {
	return UserRepository.findById(id)
}

export const getUserByEmail = async (email: string) => {
	return UserRepository.findByEmail(email)
}

export const createUser = async (payload: CreateUserInputType) => {
	const existingUser = await UserRepository.findByEmail(payload.email)
	if (existingUser) {
		return { ok: false as const, error: "User with this email already exists" }
	}
	const user = await UserRepository.createUser(payload)
	return {
		ok: true as const,
		message: "User created successfully",
		data: user,
	}
}

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	if (payload.email && payload.email !== existingUser.email) {
		const emailExists = await UserRepository.findByEmail(payload.email)
		if (emailExists) {
			return {
				ok: false as const,
				error: "User with this email already exists",
			}
		}
	}
	const updatedUser = await UserRepository.updateUser(id, payload)
	return {
		ok: true as const,
		message: "User updated successfully",
		data: updatedUser,
	}
}

export const deleteUser = async (id: number) => {
	const existingUser = await UserRepository.findById(id)
	if (!existingUser) {
		return { ok: false as const, error: "User not found" }
	}
	const deletedUser = await UserRepository.deleteUser(id)
	return {
		ok: true as const,
		message: "User deleted successfully",
		data: deletedUser,
	}
}
