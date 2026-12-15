import mongoose from "mongoose";

const { Schema } = mongoose;

const orderItemSchema = new Schema({
    item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
    amount: { type: Number, required: true },
});

const orderSchema = new Schema(
    {
        address: { type: String, required: true },
        date: { type: Date, required: true },
        profit: { type: Number },
        items: {
            type: [orderItemSchema],
            validate: [
                {
                    validator: function (arr) {
                        return arr.length <= 10;
                    },
                    message: "order cannot contain more than 10 unique items.",
                },
                {
                    validator: function (arr) {
                        const total = arr.reduce((sum, item) => sum + (item.amount || 0), 0);
                        return total <= 50;
                    },
                    message: `Total items amount cannot exceed 50.`,
                },
            ],
        },
    },
    {
        strict: "throw",
    }
);

export const Order = mongoose.model("SupplierItem", orderSchema);
