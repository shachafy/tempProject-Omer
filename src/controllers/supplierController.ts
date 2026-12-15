import logger from "../middlewares/logger";
import {
    addItemToSupplier as addItemService,
    addSupplier as addSupplierService,
    getSupplierByName,
} from "../services/supplierService";

const sendError = (res, error) => {
    logger.error(error);
    if (error instanceof Error) {
        res.status(500).json({ message: `${error.message}` });
    } else {
        res.status(500).json({ message: `${error}` });
    }
};

export const addSupplier = async (req, res) => {
    if (req.body) {
        try {
            const supplier = await addSupplierService(req.body);
            res.status(201).send(supplier);
        } catch (error) {
            sendError(res, error);
        }
    } else {
        res.status(400).json({ message: "Missing body" });
    }
};

export const addItemToSupplier = async (req, res) => {
    if (req.body) {
        try {
            const supplier = await getSupplierByName(req.params.supplierName);
            if (!supplier) {
                res.status(404).json({ message: "Supplier not found" });
            } else {
                req.body.supplierID = supplier._id;
                const item = await addItemService(req.body);
                res.status(201).json(item);
            }
        } catch (error) {
            sendError(res, error);
        }
    } else {
        res.status(400).json({ message: "Missing body" });
    }
};
