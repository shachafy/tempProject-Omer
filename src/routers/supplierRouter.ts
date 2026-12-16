import { Router } from "express";
import {
    addItemToSupplier,
    addSupplier,
    deleteSupplier,
    deleteSupplierItem,
    updateSupplier,
    updateSupplierItem,
} from "../controllers/supplierController";
import logger from "../middlewares/logger";

const supplierRouter = Router();

/**
 * @openapi
 * /supplier:
 *   post:
 *     summary: Create a new supplier.
 *     tags:
 *       - Suppliers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: inc and co.
 *     responses:
 *       200:
 *         description: A JSON object of created supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 */
supplierRouter.post("/", async (req, res) => {
    logger.info(`POST request on /supplier`);
    addSupplier(req, res);
});

/**
 * @openapi
 * /supplier/:supplierName:
 *   put:
 *     summary: Update a supplier.
 *     tags:
 *       - Suppliers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: inc and co.
 *     responses:
 *       200:
 *         description: A JSON object of the updated supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 */
supplierRouter.put("/:supplierName", async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}`);
    updateSupplier(req, res);
});

/**
 * @openapi
 * /supplier/:supplierName:
 *   delete:
 *     summary: deletes the selected supplier.
 *     tags:
 *       - Suppliers
 *     responses:
 *       200:
 *         description: A JSON object of deleted supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 694124dc8f12c940a3109b4e
 *                 name:
 *                   type: string
 *                   example: inc and co.
 */
supplierRouter.delete("/:supplierName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}`);
    deleteSupplier(req, res);
});

/**
 * @openapi
 * /supplier/:supplierName/item:
 *   post:
 *     summary: Create a new supplier item.
 *     tags:
 *       - Suppliers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: productX
 *               price:
 *                 type: integer
 *                 example: 300
 *     responses:
 *       200:
 *         description: A JSON object of created supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: productX
 *                 price:
 *                   type: integer
 *                   example: 300
 */
supplierRouter.post("/:supplierName/item", async (req, res) => {
    logger.info(`POST request on /supplier/${req.params.supplierName}/item`);
    addItemToSupplier(req, res);
});

/**
 * @openapi
 * /supplier/:supplierName/item:
 *   put:
 *     summary: Update a supplier item.
 *     tags:
 *       - Suppliers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: productX
 *               price:
 *                 type: integer
 *                 example: 300
 *     responses:
 *       200:
 *         description: A JSON object of created supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: productX
 *                 price:
 *                   type: integer
 *                   example: 300
 */
supplierRouter.put("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`PUT request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    updateSupplierItem(req, res);
});

/**
 * @openapi
 * /supplier/:supplierName/item/:itemName:
 *   delete:
 *     summary: deletes the selected supplier item.
 *     tags:
 *       - Suppliers
 *     responses:
 *       200:
 *         description: A JSON object of deleted supplier item.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: ObjectId
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 supplierID:
 *                   type: ObjectId
 *                   example: 694124a03b8f19c4027a8112
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 price:
 *                   type: integer
 *                   example: 30
 */
supplierRouter.delete("/:supplierName/item/:itemName", async (req, res) => {
    logger.info(`DELETE request on /supplier/${req.params.supplierName}/item/${req.params.itemName}`);
    deleteSupplierItem(req, res);
});

export default supplierRouter;
