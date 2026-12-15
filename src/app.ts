import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import itemRouter from "./routers/itemRouter.js";
import orderRouter from "./routers/orderRouter.js";
import supplierRouter from "./routers/supplierRouter.js";

try {
    await mongoose.connect(`${process.env.ADDRESS}`);
    console.log("Successfully connected to the MongoDB server via Mongoose");
    const app = express();
    app.use(express.json());
    app.use("/order", orderRouter);
    app.use("/item", itemRouter);
    app.use("/supplier", supplierRouter);
    app.set("view engine", "ejs");
    app.listen(process.env.PORT, () => {
        console.log(`midterm-server running at http://localhost:${process.env.PORT}`);
    });
} catch (e) {
    console.error(e);
}
