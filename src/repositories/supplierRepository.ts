import { Supplier } from "../entities/supplier";

export const createSupplier = async (supplier) => {
    return await Supplier.create(supplier);
};

export const findSupplierByName = async (name) => {
    return await Supplier.findOne({ name }).lean();
};

export const updateSupplier = async (name, newName) => {
    return await Supplier.findOneAndUpdate({ name: name }, { $set: { name: newName } });
};

export const removeSupplier = async (supplierName) => {
    return await Supplier.findOneAndDelete({ name: supplierName });
};
