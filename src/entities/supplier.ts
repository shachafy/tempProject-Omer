import mongoose from "mongoose";
import { AppError } from "../helpers/errorHandler";
import { Item } from "./item";
const { Schema } = mongoose;

const supplierItemSchema = new Schema({
    itemName: { type: String, required: [true, "Item name is required"], trim: true },
    supplierPrice: {
        type: Number,
        required: [true, "Item price is required"],
        min: [0, "Item price cannot be negative"],
    },
});

const supplierSchema = new Schema({
    name: {
        type: String,
        required: [true, "Supplier ame is required"],
        minLength: [3, "Supplier name must be at least 3 characters"],
        trim: true,
        unique: true,
    },
    items: {
        type: [supplierItemSchema],
        default: [],
        validate: {
            validator: function (arr) {
                if (this.isNew) {
                    return arr.length === 0;
                }
                return true;
            },
            message: "The items array must be empty when creating a new document.",
        },
    },
});

supplierSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await Item.deleteMany({ supplierID: doc._id }).exec();
    } else {
        throw new AppError("Supplier not found", 404);
    }
});

export const Supplier = mongoose.model("Supplier", supplierSchema);
