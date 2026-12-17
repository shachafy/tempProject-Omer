import { Router } from "express";
import {
    addItemToSupplier,
    addSupplier,
    removeItemFromSupplier,
    removeSupplier,
    updateSupplier,
    updateSupplierItem,
} from "../controllers/supplierController";
import { joiSupplierItemSchema, joiUpdateSupplierItemSchema, joiUpdateSupplierSchema } from "../entities/supplier";
import logger from "../middlewares/logger";
import { validateBody } from "../middlewares/validate";

const supplierRouter = Router();

supplierRouter.post("/", validateBody(joiUpdateSupplierSchema), async (req, res) => {
    logger.info(`POST request on /supplier`);
    addSupplier(req, res);
});

supplierRouter.put("/:supplierName", validateBody(joiUpdateSupplierSchema), async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}`);
    updateSupplier(req, res);
});

supplierRouter.delete("/:supplierName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}`);
    removeSupplier(req, res);
});

supplierRouter.post("/:supplierName/item", validateBody(joiSupplierItemSchema), async (req, res) => {
    logger.info(`POST request on /supplier/${req.params.supplierName}/item`);
    addItemToSupplier(req, res);
});

supplierRouter.put("/:supplierName/item/:itemName", validateBody(joiUpdateSupplierItemSchema), async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    updateSupplierItem(req, res);
});

supplierRouter.delete("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    removeItemFromSupplier(req, res);
});

export default supplierRouter;
