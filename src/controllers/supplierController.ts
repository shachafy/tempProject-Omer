import { sendError } from "../helpers/errorHandler.js";
import {
    addItemToSupplier as addItemService,
    addSupplier as addSupplierService,
    deleteSupplierItem as deleteSupplierItemService,
    deleteSupplier as deleteSupplierService,
    updateSupplier as updateSupplierService,
    updateSupplierItem as updateSupplierItemService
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

export const deleteSupplier = async (req, res) => {
    try {
        await deleteSupplierService(req.params.supplierName);
        return res.status(200);
    } catch (error) {
        return sendError(res, error);
    }
};

export const updateSupplier = async (req, res) => {
    try {
        const supplier = await updateSupplierService(req.params.supplierName, req.body.name);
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
        const item = await addItemService(req.params.supplierName, req.body);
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
}

export const deleteSupplierItem = async (req, res) => {
    try {
        await deleteSupplierItemService(req.params.supplierName, req.params.itemName);
        return res.status(200);
    } catch (error) {
        return sendError(res, error);
    }
};
