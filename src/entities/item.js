import mongoose from "mongoose";
const { Schema } = mongoose;

const itemSchema = new Schema(
    {
        price: { type: Number, required: true },
        stock: { type: Number, required: true, minimum: 0 },
        category: { type: String, required: true },
        supplierItem: { type: mongoose.Schema.Types.ObjectId, ref: "SupplierItem", required: true },
    },
    {
        strict: "throw",
    }
);

itemSchema.index({ name: 1, supplierItem: 1 }, { unique: true });

export const Item = mongoose.model("Item", itemSchema);
