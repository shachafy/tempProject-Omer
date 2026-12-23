import { Router } from "express";
import { addOrder, getDailyItem, getMonthlyRevenue, getWeeklyCategory } from "../controllers/orderController";
import { joiAddOrderSchema } from "../entities/order";
import logger from "../middlewares/logger";
import { validateBody } from "../middlewares/validate";

const orderRouter = Router();

orderRouter.post("/", validateBody(joiAddOrderSchema), async (req, res) => {
    logger.info(`POST request on /order`);
    addOrder(req, res);
});

orderRouter.get("/stats/monthly-revenue", async (req, res) => {
    logger.info(`GET request on /order/stats/monthly-revenue`);
    getMonthlyRevenue(req, res);
});

orderRouter.get("/stats/weekly-category", async (req, res) => {
    logger.info(`GET request on /order/stats/weekly-category`);
    getWeeklyCategory(req, res);
});

orderRouter.get("/stats/daily-item", async (req, res) => {
    logger.info(`GET request on /order/stats/daily-item`);
    getDailyItem(req, res);
});

orderRouter.get("/stats/profit-margins", async (req, res) => {
    logger.info(`GET request on /order/stats/profit-margins`);
    addOrder(req, res);
});

orderRouter.get("/stats/best-supplier", async (req, res) => {
    logger.info(`GET request on /order/stats/best-supplier`);
    addOrder(req, res);
});

orderRouter.get("/stats/supplier-spendings", async (req, res) => {
    logger.info(`GET request on /order/stats/supplier-spendings`);
    addOrder(req, res);
});

export default orderRouter;
