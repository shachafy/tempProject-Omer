import "@boostpack/joi-extract-type";
import Joi from "joi";
import initJoigoose from "joigoose";
import mongoose from "mongoose";
import { AppError } from "../helpers/errorHandler";
import { Item } from "./item";

const Joigoose = initJoigoose(mongoose);

export const joiSupplierItemSchema = Joi.object({
    itemName: Joi.string().min(3).required(),
    supplierPrice: Joi.number().min(1).required(),
}).required();

export const joiUpdateSupplierItemSchema = Joi.object({
    itemName: Joi.string().trim().min(3),
    supplierPrice: Joi.number().min(1),
})
    .required()
    .min(1);

export const joiSupplierSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .required()
        .meta({ _mongoose: { unique: true } }),
    items: Joi.array()
        .items(joiSupplierItemSchema)
        .unique("itemName")
        .meta({
            _mongoose: {
                validate: {
                    validator: function (items) {
                        const names = items.map((i) => i.itemName.trim().toLowerCase());
                        return new Set(names).size === names.length;
                    },
                    message: "Duplicate itemName values are not allowed for the same supplier.",
                },
            },
        }),
}).required();

export const joiUpdateSupplierSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .meta({ _mongoose: { unique: true } }),
})
    .required()
    .min(1);

const supplierSchema = new mongoose.Schema(Joigoose.convert(joiSupplierSchema), {
    strict: "throw",
});

supplierSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await Item.deleteMany({ supplierID: doc._id }).exec();
    } else {
        throw new AppError("Supplier not found", 404);
    }
});

export type joiUpdateSupplierItem = Joi.extractType<typeof joiUpdateSupplierItemSchema>;
export type joiSupplierItem = Joi.extractType<typeof joiSupplierItemSchema>;
export type joiUpdateSupplier = Joi.extractType<typeof joiUpdateSupplierSchema>;
export type joiSupplier = Joi.extractType<typeof joiSupplierSchema>;
export const Supplier = mongoose.model("Supplier", supplierSchema);
