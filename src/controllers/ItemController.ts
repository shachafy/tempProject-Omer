import { sendError } from "../helpers/errorHandler";
import { addItem as addItemService } from "../services/itemService";

export const addItem = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: "Missing body" });
    }

    try {
        const item = await addItemService(req.body);
        return res.status(201).json(item);
    } catch (error) {
        return sendError(res, error);
    }
};
