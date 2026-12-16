import { AppError } from "../helpers/errorHandler";
import { createItem, updateItem as updateItemRepository } from "../repositories/itemRepository";
import { findSupplierByName } from "../repositories/supplierRepository";

export const addItem = async (itemData) => {
    // const supplier = await findSupplierByName(itemData.supplierName);
    // if (!supplier) {
    //     throw new AppError("Supplier not found", 404);
    // }
    // const supplierItem = await findSupplierItemByName(supplier._id, itemData.itemName);
    // if (!supplierItem) {
    //     throw new AppError("Supplier has no such item", 404);
    // }
    // if (itemData.price < supplierItem.price * 1.3) {
    //     throw new AppError("Profit is too low", 400);
    // }
    // let item = itemData;
    // delete item["supplierName"];
    // delete item["itemName"];
    // const newItem = {
    //     ...item,
    //     supplierItem: supplierItem._id,
    // };

    // return await createItem(newItem);
};

export const updateItem = async (itemData) => {
    // const supplier = await findSupplierByName(itemData.supplierName);
    // if (!supplier) {
    //     throw new AppError("Supplier not found", 404);
    // }
    // const supplierItem = await findSupplierItemByName(supplier._id, itemData.itemName);
    // if (!supplierItem) {
    //     throw new AppError("Supplier has no such item", 404);
    // }
    // let item = itemData;
    // delete item["supplierName"];
    // delete item["itemName"];
    // const newItem = {
    //     ...item,
    //     supplierItem: supplierItem._id,
    // };

    // return await updateItemRepository(itemData.itemName, newItem);
};
