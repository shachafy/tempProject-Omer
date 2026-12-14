import { createSupplierItem } from "../repositories/supplierItemRepository.js";
import { createSupplier, findSupplierByName } from "../repositories/supplierRepository.js";

export const addSupplier = async (supplier) => {
    return await createSupplier(supplier);
};

export const getSupplierByName = async (name) => {
    return await findSupplierByName(name);
};

export const addItemToSupplier = async (supplierItem) => {
    return await createSupplierItem(supplierItem);
};
