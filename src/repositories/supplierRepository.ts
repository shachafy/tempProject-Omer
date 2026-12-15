import { Supplier } from "../entities/supplier";

export const createSupplier = async (supplier) => {
    return await Supplier.create(supplier);
};

export const findSupplierByName = async (name) => {
    return await Supplier.findOne({ name }).lean();
};
