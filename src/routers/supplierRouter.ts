import { Router } from "express";
import { addItemToSupplier, addSupplier, deleteSupplier, deleteSupplierItem } from "../controllers/supplierController";
import logger from "../middlewares/logger";

const supplierRouter = Router();

supplierRouter.post("/", async (req, res) => {
    logger.info(`POST request on /supplier`);
    addSupplier(req, res);
});

supplierRouter.delete("/:supplierName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}`);
    deleteSupplier(req, res);
})

supplierRouter.post("/:supplierName/item", async (req, res) => {
    logger.info(`POST request on /supplier/${req.params.supplierName}/item`);
    addItemToSupplier(req, res);
});

supplierRouter.delete("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    deleteSupplierItem(req, res);
});

export default supplierRouter;
