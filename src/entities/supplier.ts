import mongoose from "mongoose";
const { Schema } = mongoose;

const supplierSchema = new Schema({
    name: { type: String, required: true },
});

export const Supplier = mongoose.model("Supplier", supplierSchema);
