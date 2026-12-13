import mongoose from "mongoose";
const { Schema } = mongoose;

export const itemSchema = new Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    category: { type: String, required: true },
    supplierItem: { type: mongoose.Schema.Types.ObjectId, ref: "SupplierItem", required: true },
});

export const Item = mongoose.model("Item", itemSchema);
