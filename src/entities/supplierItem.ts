import mongoose from "mongoose";
const { Schema } = mongoose;

const supplierItemSchema = new Schema({
    supplierId: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
});

export const SupplierIterm = mongoose.model("SupplierItem", supplierItemSchema);
