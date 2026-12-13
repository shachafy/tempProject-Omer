import express from "express";
import itemRouter from "./routers/itemRouter.js";
import orderRouter from "./routers/orderRouter.js";
import supplierRouter from "./routers/supplierRouter.js";

try {
    const PORT = 3000;
    const app = express();
    app.use(express.json());
    app.use("/orders", orderRouter);
    app.use("/items", itemRouter);
    app.use("/supplliers", supplierRouter);
    app.set("view engine", "ejs");
    app.listen(PORT, () => {
        console.log(`midterm-server running at http://localhost:${PORT}`);
    });
} catch (e) {
    console.error(e);
}
