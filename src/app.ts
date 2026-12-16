import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import itemRouter from "./routers/itemRouter.js";
import orderRouter from "./routers/orderRouter.js";
import supplierRouter from "./routers/supplierRouter.js";

try {
    await mongoose.connect(`${process.env.ADDRESS}`);
    console.log("Successfully connected to the MongoDB server via Mongoose");
    const app = express();
    app.use(express.json());
    const swaggerOptions = {
        definition: {
            openapi: "3.0.0",
            info: {
                title: "My Express API",
                version: "1.0.0",
                description: "API documentation generated with Swagger",
            },
            servers: [
                {
                    url: `http://localhost:${process.env.PORT}`,
                },
            ],
        },
        apis: ["./src/routers/*.ts", "./src/app.ts"],
    };
    const swaggerSpec = swaggerJsdoc(swaggerOptions);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    app.use("/order", orderRouter);
    app.use("/item", itemRouter);
    app.use("/supplier", supplierRouter);
    app.set("view engine", "ejs");
    app.listen(process.env.PORT, () => {
        console.log(`midterm-server running at http://localhost:${process.env.PORT}`);
        console.log(`Swagger docs available at http://localhost:${process.env.PORT}/api-docs`);
    });
} catch (e) {
    console.error(e);
}
