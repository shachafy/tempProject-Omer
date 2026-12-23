import { sendError } from "../helpers/errorHandler";
import {
    addOrder as addOrderService,
    getDailyItem as getDailyItemService,
    getMonthlyRevenue as getMonthlyRevenueService,
    getWeeklyCategory as getWeeklyCategoryService,
} from "../services/orderService";

export const addOrder = async (req, res) => {
    try {
        const order = await addOrderService(req.body);
        return res.status(201).json(order);
    } catch (error) {
        return sendError(res, error);
    }
};

export const getMonthlyRevenue = async (_req, res) => {
    return res.send(await getMonthlyRevenueService());
};

export const getWeeklyCategory = async (_req, res) => {
    return res.send(await getWeeklyCategoryService());
};

export const getDailyItem = async (_req, res) => {
    return res.send(await getDailyItemService());
};
