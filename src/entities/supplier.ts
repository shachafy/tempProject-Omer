import mongoose from "mongoose";
import { SupplierItem } from "./supplierItem";
import { AppError } from "../helpers/errorHandler";
const { Schema } = mongoose;

const supplierSchema = new Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            minLength: [3, "Name must be at least 3 characters"],
            unique: true,
        },
    },
    {
        strict: "throw",
    }
);

supplierSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
        await SupplierItem.deleteMany({ supplierID: doc._id }).exec();
    } else {
        throw new AppError("Supplier not found", 404);
    }
});

export const Supplier = mongoose.model("Supplier", supplierSchema);
