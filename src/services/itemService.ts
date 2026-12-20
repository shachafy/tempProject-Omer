import { joiCreateItem, joiUpdateItemReq } from "../entities/item";
import { AppError } from "../helpers/errorHandler";
import {
    addItem as addItemRepository,
    removeItem as removeItemRepository,
    updateItem as updateItemRepository,
} from "../repositories/itemRepository";
import { findSupplierItemByName } from "../repositories/supplierRepository";

export const addItem = async (itemData: joiCreateItem) => {
    const supplierItem = await findSupplierItemByName(itemData.supplierName, itemData.itemName);
    if (!supplierItem) {
        throw new AppError(`${itemData.itemName} from supplier ${itemData.supplierName} does not exist`, 404);
    }
    if (itemData.price < supplierItem.supplierPrice * 1.3) {
        throw new AppError(`Price must be at least 30% higer then the supplier price`, 400);
    }
    return await addItemRepository({
        supplierItem: supplierItem._id,
        category: itemData.category,
        price: itemData.price,
        stock: itemData.stock,
    });
};

export const updateItem = async (itemData: joiUpdateItemReq) => {
    const supplierItem = await findSupplierItemByName(itemData.supplierName, itemData.itemName);
    if (!supplierItem) {
        throw new AppError(`${itemData.itemName} from supplier ${itemData.supplierName} does not exist`, 404);
    }
    if (itemData.price) {
        if (itemData.price < supplierItem.supplierPrice * 1.3) {
            throw new AppError(`Price must be at least 30% higer then the supplier price`, 400);
        }
    }
    console.log({
        ...(itemData.category !== undefined && { category: itemData.category }),
        ...(itemData.price !== undefined && { price: itemData.price }),
        ...(itemData.stock !== undefined && { stock: itemData.stock }),
    });
    console.log(itemData);
    return await updateItemRepository(supplierItem._id, {
        ...(itemData.category !== undefined && { category: itemData.category }),
        ...(itemData.price !== undefined && { price: itemData.price }),
        ...(itemData.stock !== undefined && { stock: itemData.stock }),
    });
};

export const removeItem = async (supplierName: string, itemName: string) => {
    const supplierItem = await findSupplierItemByName(supplierName, itemName);
    if (!supplierItem) {
        throw new AppError(`${itemName} from supplier ${supplierName} does not exist`, 404);
    }
    const item = await removeItemRepository(supplierItem._id);
    if (!item) {
        throw new AppError(`There is no shop item for this item`, 404);
    }
    return item;
};
