import { SupplierItem } from "../entities/supplierItem";

export const findSupplierItemByName = async (supplierID, name) => {
    return await SupplierItem.findOne({ name: name, supplierID: supplierID }).lean();
};

export const createSupplierItem = async (supplierItem) => {
    return await SupplierItem.create(supplierItem);
};
