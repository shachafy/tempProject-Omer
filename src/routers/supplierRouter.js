import { Router } from "express";
import { addItemToSupplier, addSupplier } from "../controllers/supplierController.js";
import logger from "../middlewares/logger.js";

const supplierRouter = Router();

supplierRouter.post("/", async (req, res) => {
    logger.info(`POST request on /supplier`);
    addSupplier(req, res);
});

supplierRouter.post("/:supplierName/item", async (req, res) => {
    logger.info(`POST request on /supplier/${req.params.supplierName}/item`);
    addItemToSupplier(req, res);
});

export default supplierRouter;
