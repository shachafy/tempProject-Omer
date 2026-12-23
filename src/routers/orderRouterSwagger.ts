/**
 * @openapi
 * /order:
 *   post:
 *     summary: Creates a new order.
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address
 *               - date
 *               - items
 *             properties:
 *               address:
 *                 type: string
 *                 description: Delivery address for the order.
 *                 example: 123 Main St, Tel Aviv
 *               date:
 *                 type: string
 *                 format: date-time
 *                 description: Date of the order.
 *                 example: 2026-12-20T14:30:00.000Z
 *               items:
 *                 type: array
 *                 minItems: 1
 *                 maxItems: 10
 *                 description: List of items included in the order.
 *                 items:
 *                   type: object
 *                   required:
 *                     - itemName
 *                     - supplierName
 *                     - amount
 *                   properties:
 *                     itemName:
 *                       type: string
 *                       minLength: 3
 *                       example: ProductX
 *                     supplierName:
 *                       type: string
 *                       minLength: 3
 *                       example: inc and co.
 *                     amount:
 *                       type: number
 *                       minimum: 1
 *                       example: 5
 *     responses:
 *       201:
 *         description: A JSON object of the newly created order.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 address:
 *                   type: string
 *                   example: 123 Main St, Tel Aviv
 *                 date:
 *                   type: string
 *                   format: date-time
 *                   example: 2026-12-20T14:30:00.000Z
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       supplier:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e4a
 *                       supplierName:
 *                         type: string
 *                         example: inc and co.
 *                       itemName:
 *                         type: string
 *                         example: ProductX
 *                       amount:
 *                         type: number
 *                         example: 5
 */

/**
 * @openapi
 * /order/stats/monthly-revenue:
 *   get:
 *     summary: Get the monthly revenue of the store.
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalRevenue:
 *                   type: number
 *                   example: 14250.50
 */

/**
 * @openapi
 * /order/stats/weekly-category:
 *   get:
 *     summary: Get the weekly most profitable category.
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 category:
 *                   type: string
 *                   example: "foods"
 */

/**
 * @openapi
 * /order/stats/daily-item:
 *   get:
 *     summary: Get the daily most profitable item.
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 itemName:
 *                   type: string
 *                   example: "ProductX"
 */
