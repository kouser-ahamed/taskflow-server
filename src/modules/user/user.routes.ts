import { Router } from "express"
import { validateRequest } from "../../middlewares/validateRequest"
import * as userController from "./user.controller"
import { CreateUserSchema } from "./user.validation"

export const userRoutes = Router()

userRoutes.post(
	"/",
	validateRequest(CreateUserSchema),
	userController.createUser,
)
userRoutes.get("/", userController.getAllUsers)
userRoutes.get("/:id", userController.getUserById)
userRoutes.patch("/:id", userController.updateUser)
userRoutes.delete("/:id", userController.deleteUser)
