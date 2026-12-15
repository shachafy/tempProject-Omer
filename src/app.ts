import express from "express";
import mongoose from "mongoose";
import itemRouter from "./routers/itemRouter.js";
import orderRouter from "./routers/orderRouter.js";
import supplierRouter from "./routers/supplierRouter.js";

try {
    const uri = "mongodb://127.0.0.1:27017/midtermDB";
    await mongoose.connect(uri);
    console.log("Successfully connected to the MongoDB server via Mongoose");
    const PORT = 3000;
    const app = express();
    app.use(express.json());
    app.use("/order", orderRouter);
    app.use("/item", itemRouter);
    app.use("/supplier", supplierRouter);
    app.set("view engine", "ejs");
    app.listen(PORT, () => {
        console.log(`midterm-server running at http://localhost:${PORT}`);
    });
} catch (e) {
    console.error(e);
}
