import mongoose from "mongoose";
const { Schema } = mongoose;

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
