import type { NextFunction, Request, Response } from "express"

const getStatusCode = (error: unknown): number => {
	if (typeof error === "object" && error !== null) {
		const raw =
			("status" in error && typeof error.status === "number"
				? error.status
				: undefined) ??
			("statusCode" in error && typeof error.statusCode === "number"
				? error.statusCode
				: undefined)
		if (raw && raw >= 400 && raw < 600) {
			return raw
		}
	}
	return 500
}

export const globalErrorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (res.headersSent) {
		next(err)
		return
	}

	const statusCode = getStatusCode(err)
	const message =
		err instanceof Error && err.message ? err.message : "Internal Server Error"

	res.status(statusCode).json({
		success: false,
		message,
	})
}
