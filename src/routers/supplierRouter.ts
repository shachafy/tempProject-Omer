import { Router } from "express";
import {
    addItemToSupplier,
    addSupplier,
    removeSupplier,
    removeItemFromSupplier,
    updateSupplier,
    updateSupplierItem,
} from "../controllers/supplierController";
import logger from "../middlewares/logger";

const supplierRouter = Router();

supplierRouter.post("/", async (req, res) => {
    logger.info(`POST request on /supplier`);
    addSupplier(req, res);
});

supplierRouter.put("/:supplierName", async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}`);
    updateSupplier(req, res);
});

supplierRouter.delete("/:supplierName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}`);
    removeSupplier(req, res);
});

supplierRouter.post("/:supplierName/item", async (req, res) => {
    logger.info(`POST request on /supplier/${req.params.supplierName}/item`);
    addItemToSupplier(req, res);
});

supplierRouter.put("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    updateSupplierItem(req, res);
});

supplierRouter.delete("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    removeItemFromSupplier(req, res);
});

export default supplierRouter;
