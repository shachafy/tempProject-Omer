import mongoose from "mongoose";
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

export const Supplier = mongoose.model("Supplier", supplierSchema);
