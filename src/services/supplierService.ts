import { AppError } from "../helpers/errorHandler";
import { createSupplierItem, removeSupplierItem } from "../repositories/supplierItemRepository.js";
import { createSupplier, findSupplierByName, removeSupplier } from "../repositories/supplierRepository.js";

export const getSupplierByName = async (name) => {
    return await findSupplierByName(name);
};

export const addSupplier = async (supplierData) => {
    return await createSupplier(supplierData);
};

export const addItemToSupplier = async (supplierName: string, itemData) => {
    const supplier = await findSupplierByName(supplierName);
    if (!supplier) {
        throw new AppError("Supplier not found", 404);
    }

    const newItem = {
        ...itemData,
        supplierID: supplier._id,
    };

    return await createSupplierItem(newItem);
};

export const deleteSupplier = async (supplierName) => {
    return await removeSupplier(supplierName);
};

export const deleteSupplierItem = async (supplierName, itemName) => {
        const supplier = await findSupplierByName(supplierName);
    if (!supplier) {
        throw new AppError("Supplier not found", 404);
    }
    return await removeSupplierItem(supplier._id, itemName);
};
