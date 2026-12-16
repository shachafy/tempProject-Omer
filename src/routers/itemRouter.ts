import { Router } from "express";
import { addItem, updateItem } from "../controllers/itemController";
import logger from "../middlewares/logger";

const itemRouter = Router();

/**
 * @openapi
 * /item:
 *   post:
 *     summary: Create a new store item.
 *     tags:
 *       - Items
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - supplierName
 *               - itemName
 *               - price
 *               - category
 *               - stock
 *             properties:
 *               supplierName:
 *                 type: string
 *                 example: inc and co.
 *               itemName:
 *                 type: string
 *                 example: ProductX
 *               price:
 *                 type: integer
 *                 example: 1000
 *               category:
 *                 type: string
 *                 example: foods
 *               stock:
 *                 type: integer
 *                 example: 24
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
 *                 supplierItem:
 *                   type: ObjectId
 *                   example: 694124a03b8f19c4027a8112
 *                 price:
 *                   type: integer
 *                   example: 1000
 *                 category:
 *                   type: string
 *                   example: foods
 *                 stock:
 *                   type: integer
 *                   example: 24
 */
itemRouter.post("/", async (req, res) => {
    logger.info(`POST request on /item`);
    addItem(req, res);
});

/**
 * @openapi
 * /item:
 *   post:
 *     summary: Create a new store item.
 *     tags:
 *       - Items
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - supplierName
 *               - itemName
 *               - price
 *               - category
 *               - stock
 *             properties:
 *               supplierName:
 *                 type: string
 *                 example: inc and co.
 *               itemName:
 *                 type: string
 *                 example: ProductX
 *               price:
 *                 type: integer
 *                 example: 1000
 *               category:
 *                 type: string
 *                 example: foods
 *               stock:
 *                 type: integer
 *                 example: 24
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
 *                 supplierItem:
 *                   type: ObjectId
 *                   example: 694124a03b8f19c4027a8112
 *                 price:
 *                   type: integer
 *                   example: 1000
 *                 category:
 *                   type: string
 *                   example: foods
 *                 stock:
 *                   type: integer
 *                   example: 24
 */
itemRouter.put("/", async (req, res) => {
    logger.info(`PUT request on /item`);
    updateItem(req, res);
});

export default itemRouter;
