import { Router } from "express";
import logger from "../middlewares/logger";
import { addOrder } from "../controllers/orderController";
import { joiAddOrderSchema } from "../entities/order";
import { validateBody } from "../middlewares/validate";

const orderRouter = Router();

orderRouter.post("/", validateBody(joiAddOrderSchema), async (req, res) => {
    logger.info(`POST request on /order`);
    addOrder(req, res);
});

export default orderRouter;
