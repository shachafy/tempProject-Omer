import { joiSupplierItem, joiUpdateSupplier, joiUpdateSupplierItem, Supplier } from "../entities/supplier";
import { AppError } from "../helpers/errorHandler";

export const findSupplierByName = async (supplierName: string) => {
    return await Supplier.findOne({ name: supplierName });
};

export const findSupplierItemByName = async (supplierName: string, itemName: string) => {
    const supplier = await Supplier.findOne({ name: supplierName, "items.itemName": itemName }, { "items.$": 1 });
    return supplier?.items[0] || null;
};

export async function findSupplierItemById(itemId: string) {
    const supplier = await Supplier.findOne({ "items._id": itemId }, { "items.$": 1 }).lean();
    return supplier?.items?.[0] ?? null;
}

export const addSupplier = async (supplierData: joiUpdateSupplier) => {
    return await Supplier.create(supplierData);
};

export const updateSupplier = async (supplierName: string, supplierData: joiUpdateSupplier) => {
    return await Supplier.findOneAndUpdate(
        { name: supplierName },
        { $set: supplierData },
        { returnDocument: "after" }
    ).orFail(new AppError(`Supplier ${supplierName} not found`, 404));
};

export const removeSupplier = async (supplierName: string) => {
    return await Supplier.findOneAndDelete({ name: supplierName }).orFail(
        new AppError(`Supplier ${supplierName} not found`, 404)
    );
};

export const addItemToSupplier = async (supplierName: string, itemData: joiSupplierItem) => {
    return await Supplier.findOneAndUpdate(
        {
            name: supplierName,
            "items.itemName": {
                $not: { $regex: new RegExp(`^${itemData.itemName.trim()}$`, "i") },
            },
        },
        { $push: { items: itemData } },
        { returnDocument: "after", runValidators: true }
    );
};

export const updateSupplierItem = async (supplierName: string, itemName: string, itemData: joiUpdateSupplierItem) => {
    return await Supplier.findOneAndUpdate(
        { name: supplierName, "items.itemName": itemName },
        { $set: itemData },
        { returnDocument: "after" }
    );
};

export const removeSupplierItem = async (supplierName: string, itemName: string) => {
    return await Supplier.findOneAndUpdate(
        { name: supplierName, "items.itemName": itemName },
        { $pull: { items: { itemName: itemName } } }
    ).orFail(new AppError(`Item ${itemName} not found for supplier ${supplierName}`, 404));
};
