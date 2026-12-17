import { Router } from "express";
import { addItem, updateItem } from "../controllers/itemController";
import logger from "../middlewares/logger";

const itemRouter = Router();

itemRouter.post("/", async (req, res) => {
    logger.info(`POST request on /item`);
    addItem(req, res);
});

itemRouter.put("/", async (req, res) => {
    logger.info(`PUT request on /item`);
    updateItem(req, res);
});

export default itemRouter;
