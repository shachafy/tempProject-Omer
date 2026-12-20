import { sendError } from "../helpers/errorHandler";
import { addOrder as addOrderService } from "../services/orderService"

export const addOrder = async (req, res) => {
    try {
        const order = await addOrderService(req.body);
        return res.status(201).json(order);
    } catch (error) {
        return sendError(res, error);
    }
}