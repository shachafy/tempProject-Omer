import mongoose from "mongoose";
const { Schema } = mongoose;

const itemSchema = new Schema(
    {
        price: { type: Number, required: true, min: 1 },
        stock: { type: Number, required: true, min: 0 },
        category: { type: String, required: true },
        supplierItem: { type: mongoose.Schema.Types.ObjectId, ref: "SupplierItem", required: true },
    },
    {
        strict: "throw",
    }
);

itemSchema.index({ supplierItem: 1 }, { unique: true });

export const Item = mongoose.model("Item", itemSchema);
