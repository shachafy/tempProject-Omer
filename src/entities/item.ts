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

itemSchema.pre("deleteMany", { document: false, query: true }, async function () {
    const filter = this.getFilter();
    const supplierItems = await this.model.find(filter).select("_id").lean();
    const supplierItemsIds = supplierItems.map((doc) => doc._id);
    if (supplierItemsIds.length > 0) {
        await Item.deleteMany({ supplierItem: { $in: supplierItemsIds } });
    }
});

itemSchema.index({ supplierItem: 1 }, { unique: true });

export const Item = mongoose.model("Item", itemSchema);
