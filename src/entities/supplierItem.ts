import mongoose from "mongoose";
const { Schema } = mongoose;

const supplierItemSchema = new Schema(
    {
        supplierID: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true, min: 1 },
    },
    {
        strict: "throw",
    }
);

supplierItemSchema.index({ name: 1, supplierId: 1 }, { unique: true });

export const SupplierItem = mongoose.model("SupplierItem", supplierItemSchema);
