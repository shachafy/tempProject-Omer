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
 *                 minLength: 3
 *                 example: inc and co.
 *               items:
 *                 type: array
 *                 default: []
 *                 items:
 *                   type: object
 *                   required:
 *                     - itemName
 *                     - supplierPrice
 *                   properties:
 *                     itemName:
 *                       type: string
 *                       example: Steel Bolts
 *                     supplierPrice:
 *                       type: number
 *                       minimum: 0
 *                       example: 12.5
 *     responses:
 *       200:
 *         description: A JSON object of created supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       itemName:
 *                         type: string
 *                         example: Steel Bolts
 *                       supplierPrice:
 *                         type: number
 *                         example: 12.5
 */

/**
 * @openapi
 * /supplier/{supplierName}:
 *   put:
 *     summary: Update a supplier.
 *     tags:
 *       - Suppliers
 *     parameters:
 *       - in: path
 *         name: supplierName
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 3
 *         description: The current name of the supplier to update.
 *         example: inc and co.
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
 *                 minLength: 3
 *                 example: inc and co.
 *               items:
 *                 type: array
 *                 default: []
 *                 items:
 *                   type: object
 *                   required:
 *                     - itemName
 *                     - supplierPrice
 *                   properties:
 *                     itemName:
 *                       type: string
 *                       example: Steel Bolts
 *                     supplierPrice:
 *                       type: number
 *                       minimum: 0
 *                       example: 12.5
 *     responses:
 *       200:
 *         description: A JSON object of the updated supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       itemName:
 *                         type: string
 *                         example: Steel Bolts
 *                       supplierPrice:
 *                         type: number
 *                         example: 12.5
 */

/**
 * @openapi
 * /supplier/{supplierName}:
 *   delete:
 *     summary: Deletes the selected supplier.
 *     tags:
 *       - Suppliers
 *     parameters:
 *       - in: path
 *         name: supplierName
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 3
 *         description: The name of the supplier to delete.
 *         example: inc and co.
 *     responses:
 *       200:
 *         description: A JSON object of deleted supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 694124dc8f12c940a3109b4e
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 694124dc8f12c940a3109b4f
 *                       itemName:
 *                         type: string
 *                         example: Steel Bolts
 *                       supplierPrice:
 *                         type: number
 *                         example: 12.5
 */

/**
 * @openapi
 * /supplier/{supplierName}/item:
 *   post:
 *     summary: Create a new supplier item.
 *     tags:
 *       - Suppliers
 *     parameters:
 *       - in: path
 *         name: supplierName
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 3
 *         description: The name of the supplier to add the item to.
 *         example: inc and co.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - itemName
 *               - supplierPrice
 *             properties:
 *               itemName:
 *                 type: string
 *                 example: productX
 *               supplierPrice:
 *                 type: number
 *                 minimum: 0
 *                 example: 300
 *     responses:
 *       200:
 *         description: A JSON object of the updated supplier with the new item.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       itemName:
 *                         type: string
 *                         example: productX
 *                       supplierPrice:
 *                         type: number
 *                         example: 300
 */

/**
 * @openapi
 * /supplier/{supplierName}/item/{itemName}:
 *   put:
 *     summary: Update a supplier item.
 *     tags:
 *       - Suppliers
 *     parameters:
 *       - in: path
 *         name: supplierName
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 3
 *         description: The name of the supplier.
 *         example: inc and co.
 *       - in: path
 *         name: itemName
 *         required: true
 *         schema:
 *           type: string
 *         description: The name of the supplier item to delete.
 *         example: productX
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - itemName
 *               - supplierPrice
 *             properties:
 *               itemName:
 *                 type: string
 *                 example: productX
 *               supplierPrice:
 *                 type: number
 *                 minimum: 0
 *                 example: 300
 *     responses:
 *       200:
 *         description: A JSON object of the updated supplier.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       itemName:
 *                         type: string
 *                         example: productX
 *                       supplierPrice:
 *                         type: number
 *                         example: 300
 */

/**
 * @openapi
 * /supplier/{supplierName}/item/{itemName}:
 *   delete:
 *     summary: Deletes the selected supplier item.
 *     tags:
 *       - Suppliers
 *     parameters:
 *       - in: path
 *         name: supplierName
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 3
 *         description: The name of the supplier.
 *         example: inc and co.
 *       - in: path
 *         name: itemName
 *         required: true
 *         schema:
 *           type: string
 *         description: The name of the supplier item to delete.
 *         example: productX
 *     responses:
 *       200:
 *         description: A JSON object of the updated supplier after item deletion.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: 65a8f1b2c9e77b4f1a2d3e4f
 *                 name:
 *                   type: string
 *                   example: inc and co.
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 65a8f1b2c9e77b4f1a2d3e50
 *                       itemName:
 *                         type: string
 *                         example: Steel Bolts
 *                       supplierPrice:
 *                         type: number
 *                         example: 12.5
 */
