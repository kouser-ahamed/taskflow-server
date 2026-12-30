import type { NextFunction, Request, Response } from "express"
import { sendResponse } from "../utils/sendResponse"

export const globalErrorHandler = (
	_err: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	sendResponse(res, {
		statusCode: 500,
		success: false,
		message: "Internal Server Error",
	})
}
