import { Item as Items, joiItem, joiUpdateItem } from "../entities/item";

export const findItemBySupplierItemId = async (supplierItem: string) => {
    return await Items.findOne({ supplierItem: supplierItem });
};

export const addItem = async (itemData: joiItem) => {
    return await Items.create(itemData);
};

export const updateItem = async (supplierItem: string, itemData: joiUpdateItem) => {
    return await Items.findOneAndUpdate(
        { supplierItem: supplierItem },
        { $set: itemData },
        { returnDocument: "after" }
    );
};

export const removeItem = async (supplierItem: string) => {
    return await Items.findOneAndDelete({ supplierItem: supplierItem });
};

export const updateItemPrice = async (supplierItem) => {
    await Items.findOneAndUpdate(
        {
            supplierItem: supplierItem._id,
            price: { $lt: supplierItem.supplierPrice },
        },
        {
            $set: { price: supplierItem.supplierPrice * 1.3 },
        },
        {
            returnDocument: "after",
            runValidators: true,
        }
    );
};
