import mongoose from "mongoose";
const { Schema } = mongoose;

const orderSchema = new Schema(
    {
        address: { type: String, required: true },
        date: { type: Date, required: true },
        profit: { type: Number },
        items: [
            {
                item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
                amount: { type: Number, required: true },
            },
        ],
    },
    {
        strict: "throw",
    }
);

export const Order = mongoose.model("SupplierItem", orderSchema);
