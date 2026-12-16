import { Supplier } from "../entities/supplier";

export const findSupplierByName = async (supplierName) => {
    return await Supplier.findOne({ name: supplierName });
};

export const addSupplier = async (supplier) => {
    return await Supplier.create(supplier);
};

export const updateSupplier = async (supplierName, supplierData) => {
    return await Supplier.findOneAndUpdate({ name: supplierName }, { $set: supplierData }, { returnDocument: "after" });
};

export const removeSupplier = async (supplierName) => {
    return await Supplier.findOneAndDelete({ name: supplierName });
};

export const addItemToSupplier = async (supplierName, itemData) => {
    return await Supplier.findOneAndUpdate({ name: supplierName }, { $push: { items: itemData } });
};

export const updateSupplierItem = async (supplierName, itemName, itemData) => {
    const updateFields = Object.fromEntries(
        Object.entries(itemData).map(([key, value]) => [
            key.startsWith("items.$.") ? key : `items.$.${key.replace(/^items\./, "")}`,
            value,
        ])
    );

    return await Supplier.findOneAndUpdate(
        { name: supplierName, "items.itemName": itemName },
        { $set: updateFields },
        { returnDocument: "after" }
    );
};

export const removeSupplierItem = async (supplierName, itemName) => {
    return await Supplier.findOneAndUpdate({ name: supplierName }, { $pull: { items: { itemName: itemName } } });
};
