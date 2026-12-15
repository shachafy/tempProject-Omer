import { Router } from "express";
import logger from "../middlewares/logger";
import { addItem } from "../controllers/itemController";

const itemRouter = Router();

itemRouter.post("/", async (req, res) => {
    logger.info(`POST request on /item`);
    addItem(req, res);
});

export default itemRouter;