import { sendError } from "../helpers/errorHandler.js";
import {
    addItemToSupplier as addItemToSupplierService,
    addSupplier as addSupplierService,
    removeSupplierItem as removeItemFromSupplierService,
    removeSupplier as removeSupplierService,
    updateSupplierItem as updateSupplierItemService,
    updateSupplier as updateSupplierService,
} from "../services/supplierService.js";

export const addSupplier = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Missing body" });
    }

    try {
        const supplier = await addSupplierService(req.body);
        return res.status(201).json(supplier);
    } catch (error) {
        return sendError(res, error);
    }
};

export const updateSupplier = async (req, res) => {
    try {
        const supplier = await updateSupplierService(req.params.supplierName, req.body);
        return res.status(200).json(supplier);
    } catch (error) {
        return sendError(res, error);
    }
};

export const removeSupplier = async (req, res) => {
    try {
        const supplier = await removeSupplierService(req.params.supplierName);
        return res.status(200).json(supplier);
    } catch (error) {
        return sendError(res, error);
    }
};

export const addItemToSupplier = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Missing body" });
    }

    try {
        const item = await addItemToSupplierService(req.params.supplierName, req.body);
        return res.status(201).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};

export const updateSupplierItem = async (req, res) => {
    try {
        const supplierItem = await updateSupplierItemService(req.params.supplierName, req.params.itemName, req.body);
        return res.status(200).json(supplierItem);
    } catch (error) {
        return sendError(res, error);
    }
};

export const removeItemFromSupplier = async (req, res) => {
    try {
        const item = await removeItemFromSupplierService(req.params.supplierName, req.params.itemName);
        return res.status(200).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};
