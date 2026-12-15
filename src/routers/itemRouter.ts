import { Router } from "express";
import logger from "../middlewares/logger";

const itemRouter = Router();

itemRouter.post("/", async (req, res) => {
    logger.info(`POST request on /item`);
    addItem(req, res);
});

export default itemRouter;