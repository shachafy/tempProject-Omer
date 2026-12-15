import { Response } from "express";
import logger from "../middlewares/logger";

export class AppError extends Error {
    public readonly statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, AppError.prototype);
    }
}

export const sendError = (res: Response, error: unknown) => {
    logger.error(error);
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
    }
    return res.status(500).json({ message: error});
};
