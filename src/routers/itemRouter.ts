import { Router } from "express";
import { addItem, removeItem, updateItem } from "../controllers/itemController";
import { joiCreateItemReqSchema, joiUpdateItemReqSchema } from "../entities/item";
import logger from "../middlewares/logger";
import { validateBody } from "../middlewares/validate";

const itemRouter = Router();

itemRouter.post("/", validateBody(joiCreateItemReqSchema), async (req, res) => {
    logger.info(`POST request on /item`);
    addItem(req, res);
});

itemRouter.put("/", validateBody(joiUpdateItemReqSchema), async (req, res) => {
    logger.info(`PUT request on /item`);
    updateItem(req, res);
});

itemRouter.delete("/:supplierName/:itemName", async (req, res) => {
    logger.info(`DELETE request on /item/${req.params.supplierName}/${req.params.itemName}`);
    removeItem(req, res);
});

export default itemRouter;
