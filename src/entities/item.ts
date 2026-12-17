import "@boostpack/joi-extract-type";
import Joi from "joi";
import initJoigoose from "joigoose";
import mongoose from "mongoose";

const Joigoose = initJoigoose(mongoose);

export const joiCreateItemReqSchema = Joi.object({
    supplierName: Joi.string().min(3).required(),
    itemName: Joi.string().min(3).required(),
    category: Joi.string().min(3).required(),
    price: Joi.number().min(1).required(),
    stock: Joi.number().min(0).required(),
}).required();

export const joiUpdateItemReqSchema = Joi.object({
    supplierName: Joi.string().min(3).required(),
    itemName: Joi.string().min(3).required(),
    category: Joi.string().min(3),
    price: Joi.number().min(1),
    stock: Joi.number().min(0),
})
    .required()
    .min(1);

export const joiUpdateItemSchema = Joi.object({
    category: Joi.string().min(3),
    price: Joi.number().min(1),
    stock: Joi.number().min(0),
})
    .required()
    .min(1);

export const joiItemSchema = Joi.object({
    supplierItem: Joi.string()
        .hex()
        .length(24)
        .required()
        .meta({
            _mongoose: {
                type: "ObjectId",
                unique: true,
            },
        }),
    category: Joi.string().min(3).required(),
    price: Joi.number().min(1).required(),
    stock: Joi.number().min(0).required(),
}).required();

const itemSchema = new mongoose.Schema(Joigoose.convert(joiItemSchema), {
    strict: "throw",
});

export type joiCreateItem = Joi.extractType<typeof joiCreateItemReqSchema>;
export type joiUpdateItemReq = Joi.extractType<typeof joiUpdateItemReqSchema>;
export type joiUpdateItem = Joi.extractType<typeof joiUpdateItemSchema>;
export type joiItem = Joi.extractType<typeof joiItemSchema>;
export const Item = mongoose.model("Item", itemSchema);
