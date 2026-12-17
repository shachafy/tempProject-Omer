import { sendError } from "../helpers/errorHandler";
import {
    addItem as addItemService,
    removeItem as removeItemService,
    updateItem as updateItemService,
} from "../services/itemService";

export const addItem = async (req, res) => {
    try {
        const item = await addItemService(req.body);
        return res.status(201).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};

export const updateItem = async (req, res) => {
    try {
        const item = await updateItemService(req.body);
        return res.status(201).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};

export const removeItem = async (req, res) => {
    try {
        const item = await removeItemService(req.params.supplierName, req.params.itemName);
        return res.status(200).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};
