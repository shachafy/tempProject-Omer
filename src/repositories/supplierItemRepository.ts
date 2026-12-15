import { SupplierItem } from "../entities/supplierItem";

export const createSupplierItem = async (supplierItem) => {
    return await SupplierItem.create(supplierItem);
};
