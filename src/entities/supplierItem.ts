import mongoose from "mongoose";
import { AppError } from "../helpers/errorHandler";
import { Item } from "./item";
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

supplierItemSchema.pre("findOneAndDelete", async function (doc) {
    if (doc) {
        await Item.deleteMany({ supplierItem: doc._id }).exec();
    } else {
        throw new AppError("Item not found", 404);
    }
});

supplierItemSchema.pre("deleteMany", { document: false, query: true }, async function () {
    const filter = this.getFilter();
    const supplierItems = await this.model.find(filter).select("_id").lean();
    const supplierItemsIds = supplierItems.map((doc) => doc._id);
    if (supplierItemsIds.length > 0) {
        await Item.deleteMany({ supplierItem: { $in: supplierItemsIds } });
    }
});

supplierItemSchema.index({ name: 1, supplierId: 1 }, { unique: true });

export const SupplierItem = mongoose.model("SupplierItem", supplierItemSchema);
