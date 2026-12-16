import { AppError } from "../helpers/errorHandler";
import {
    addItemToSupplier as addItemToSupplierRepository,
    addSupplier as addSupplierRepository,
    findSupplierByName,
    removeSupplierItem as removeSupplierItemRepository,
    removeSupplier as removeSupplierRepository,
    updateSupplierItem as updateSupplierItemRepository,
    updateSupplier as updateSupplierRepository,
} from "../repositories/supplierRepository.js";

export const getSupplierByName = async (name: string) => {
    return await findSupplierByName(name);
};

export const addSupplier = async (supplierData: JSON) => {
    return await addSupplierRepository(supplierData);
};

export const updateSupplier = async (name: string, supplierData: JSON) => {
    if (!supplierData) {
        throw new AppError("No data to update", 400);
    }
    return await updateSupplierRepository(name, supplierData);
};

export const removeSupplier = async (supplierName: string) => {
    return await removeSupplierRepository(supplierName);
};

export const addItemToSupplier = async (supplierName: string, itemData: JSON) => {
    return await addItemToSupplierRepository(supplierName, itemData);
};

export const updateSupplierItem = async (supplierName: string, itemName: string, itemData: JSON) => {
    return await updateSupplierItemRepository(supplierName, itemName, itemData);
};

export const removeSupplierItem = async (supplierName: string, itemName: string) => {
    return await removeSupplierItemRepository(supplierName, itemName);
};
