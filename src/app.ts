import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { globalErrorHandler } from "@/errors/globalErrorHandler"
import { userRoutes } from "@/modules/user/user.routes"
import { sendResponse } from "@/utils/sendResponse"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "Kouser Ahamed",
	})
})

app.use("/api/users", userRoutes)

// Not Found Middleware
app.use((_req: Request, res: Response) => {
	sendResponse(res, {
		statusCode: 404,
		success: false,
		message: "Route not found",
	})
})

app.use(globalErrorHandler)
