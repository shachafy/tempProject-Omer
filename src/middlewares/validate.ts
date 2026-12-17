import { NextFunction, Request, Response } from "express";
import Joi from "joi";

export const validateBody = (schema: Joi.Schema) => (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        allowUnknown: false,
    });

    if (error) {
        res.status(400).json({
            message: "Validation failed",
            errors: error.details.map((detail) => detail.message),
        });
        return;
    }

    req.body = value;
    next();
};
