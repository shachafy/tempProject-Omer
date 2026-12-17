import { joiSupplierItem, joiUpdateSupplier, joiUpdateSupplierItem } from "../entities/supplier.js";
import { AppError } from "../helpers/errorHandler.js";
import {
    addItemToSupplier as addItemToSupplierRepository,
    addSupplier as addSupplierRepository,
    findSupplierByName,
    findSupplierItemByName,
    removeSupplierItem as removeSupplierItemRepository,
    removeSupplier as removeSupplierRepository,
    updateSupplierItem as updateSupplierItemRepository,
    updateSupplier as updateSupplierRepository,
} from "../repositories/supplierRepository.js";

export const getSupplierByName = async (name: string) => {
    return await findSupplierByName(name);
};

export const addSupplier = async (supplierData: joiUpdateSupplier) => {
    return await addSupplierRepository(supplierData);
};

export const updateSupplier = async (name: string, supplierData: joiUpdateSupplier) => {
    const allowedSupplierData = Object.fromEntries(
        Object.entries(supplierData).filter(([key]) => key !== "items" && !key.startsWith("items."))
    );
    return await updateSupplierRepository(name, allowedSupplierData);
};

export const removeSupplier = async (supplierName: string) => {
    return await removeSupplierRepository(supplierName);
};

export const addItemToSupplier = async (supplierName: string, itemData: joiSupplierItem) => {
    const updatedSupplier = await addItemToSupplierRepository(supplierName, itemData);
    if (!updatedSupplier) {
        const supplierExists = await findSupplierByName(supplierName);

        if (!supplierExists) {
            throw new AppError(`Supplier ${supplierName} not found`, 404);
        }
        throw new AppError(`Item already exists for supplier "${supplierName}`, 409);
    }
    return updatedSupplier;
};

export const updateSupplierItem = async (supplierName: string, itemName: string, itemData: joiUpdateSupplierItem) => {
    const updateFields = Object.fromEntries(
        Object.entries(itemData).map(([key, value]) => [
            key.startsWith("items.$.") ? key : `items.$.${key.replace(/^items\./, "")}`,
            value,
        ])
    );
    if (itemData.itemName) {
        const supplierItem = await findSupplierItemByName(supplierName, itemData.itemName);
        if (supplierItem) {
            throw new AppError(`Item ${itemData.itemName} already exists for supplier "${supplierName}`, 409);
        }
    }
    const updatedSupplier = await updateSupplierItemRepository(supplierName, itemName, updateFields);
    if (!updatedSupplier) {
        const supplierExists = await findSupplierByName(supplierName);

        if (!supplierExists) {
            throw new AppError(`Supplier ${supplierName} not found`, 404);
        }
        throw new AppError(`Item ${itemName} not found`, 404);
    }
    return updatedSupplier;
};

export const removeSupplierItem = async (supplierName: string, itemName: string) => {
    return await removeSupplierItemRepository(supplierName, itemName);
};
