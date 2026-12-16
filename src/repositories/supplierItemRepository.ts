import { SupplierItem } from "../entities/supplierItem";

export const findSupplierItemByName = async (supplierID, name) => {
    return await SupplierItem.findOne({ name: name, supplierID: supplierID }).lean();
};

export const createSupplierItem = async (supplierItem) => {
    return await SupplierItem.create(supplierItem);
};

export const removeSupplierItem = async (supplierId, itemName) => {
    return await SupplierItem.findOneAndDelete({ name: itemName, supplierID: supplierId });
};

export const updateSupplierItem = async (itemName, itemData) => {
    return await SupplierItem.findOneAndUpdate({ name: itemName }, { $set: itemData });
};
