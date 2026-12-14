import { SupplierItem } from "../entities/supplierItem.js";

export const createSupplierItem = async (supplierItem) => {
    return await SupplierItem.create(supplierItem);
};
