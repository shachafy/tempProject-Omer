import Joi from "joi";
import initJoigoose from "joigoose";
import mongoose from "mongoose";

const Joigoose = initJoigoose(mongoose);

export const joiAddOrderSchema = Joi.object({
    address: Joi.string().required(),
    date: Joi.date().required(),
    items: Joi.array()
        .items(
            Joi.object({
                itemName: Joi.string().min(3).required(),
                supplierName: Joi.string().min(3).required(),
                amount: Joi.number().min(1).required(),
            })
                .min(1)
                .max(10)
                .required()
        )
        .required(),
}).required();

export const joiOrderItemSchema = Joi.object({
    supplier: Joi.string()
        .hex()
        .length(24)
        .required()
        .meta({
            _mongoose: {
                type: "ObjectId",
            },
        }),
    supplierName: Joi.string().min(3).required(),
    supplierItem: Joi.string()
        .hex()
        .length(24)
        .required()
        .meta({
            _mongoose: {
                type: "ObjectId",
            },
        }),
    itemName: Joi.string().min(3).required(),
    shopItem: Joi.string()
        .hex()
        .length(24)
        .required()
        .meta({
            _mongoose: {
                type: "ObjectId",
            },
        }),
    category: Joi.string().min(3).required(),
    supplierPrice: Joi.number().min(1).required(),
    shopPrice: Joi.number().min(1).required(),
    netProfit: Joi.number().required(),
    availableStock: Joi.number().required(),
    amount: Joi.number().min(1).required(),
}).required();

export const joiOrderSchema = Joi.object({
    address: Joi.string().required(),
    date: Joi.date().required(),
    items: Joi.array()
        .items(joiOrderItemSchema)
        .min(1)
        .max(10)
        .required()
        .meta({
            _mongoose: {
                validate: [
                    {
                        validator: function (items) {
                            const names = items.map((i) => i.itemName.trim().toLowerCase());
                            return new Set(names).size === names.length;
                        },
                        message: "Duplicate items values are not allowed for the same order.",
                    },
                    {
                        validator: function (items) {
                            return items.length > 10;
                        },
                        message: "Order caannot have more than 10 unique items.",
                    },
                    {
                        validator: function (items) {
                            return items.reduce((sum, item) => sum + item.amount, 0);
                        },
                        message: "Order cannot have more than 50 items in total.",
                    },
                ],
            },
        }),
}).required();

const orderSchema = new mongoose.Schema(Joigoose.convert(joiOrderSchema), {
    strict: "throw",
});

export type joiAddOrder = Joi.extractType<typeof joiAddOrderSchema>;
export type joiOrderItem = Joi.extractType<typeof joiOrderItemSchema>;
export type joiOrder = Joi.extractType<typeof joiOrderSchema>;
export const Order = mongoose.model("Order", orderSchema);
