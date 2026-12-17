import "@boostpack/joi-extract-type";
import Joi from "joi";
import initJoigoose from "joigoose";
import mongoose from "mongoose";
const { Schema } = mongoose;

const Joigoose = initJoigoose(mongoose);

const joiItemSchema = Joi.object({});

const itemSchema = new Schema(
    {
        supplierItem: { type: mongoose.Schema.Types.ObjectId, ref: "SupplierItem", required: true },
        price: { type: Number, required: true, min: 1 },
        category: { type: String, required: true },
        stock: { type: Number, required: true, min: 0 },
    },
    {
        strict: "throw",
    }
);

itemSchema.index({ supplierItem: 1 }, { unique: true });

export const Item = mongoose.model("Item", itemSchema);
