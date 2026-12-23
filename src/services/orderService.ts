import { joiAddOrder, joiOrderItem } from "../entities/order";
import { AppError } from "../helpers/errorHandler";
import { findItemBySupplierItemId } from "../repositories/itemRepository";
import {
    addOrder as addOrderRepository,
    getDailyItem as getDailyItemRepository,
    getMonthlyRevenue as getMonthlyRevenueRepository,
    getWeeklyCategory as getWeeklyCategoryRepository,
} from "../repositories/orderRepository";
import { findSupplierByName, findSupplierItemById } from "../repositories/supplierRepository";

export const addOrder = async (order: joiAddOrder) => {
    let detailedOrder = {
        date: order.date,
        address: order.address,
        items: [] as joiOrderItem[],
    };
    for (const item of order.items) {
        const supplier = await findSupplierByName(item.supplierName);
        if (!supplier) {
            throw new AppError(`Supplier ${item.supplierName} does not exist`, 404);
        }
        const supplierItem = supplier.items.find((i) => i.itemName === item.itemName);
        if (!supplierItem) {
            throw new AppError(`Supplier item ${item.itemName} does not exist`, 404);
        }

        const shopItem = await findItemBySupplierItemId(supplierItem._id);
        if (!shopItem) {
            throw new AppError(`Shop item for ${supplierItem.itemName} does not exist`, 404);
        }

        if (shopItem.stock < item.amount) {
            throw new AppError(`Insufficient stock for item ${supplierItem.itemName}`, 400);
        }

        detailedOrder.items.push({
            supplier: supplier._id,
            supplierName: supplier.name,
            supplierItem: supplierItem._id,
            itemName: supplierItem.itemName,
            shopItem: shopItem._id,
            category: shopItem.category,
            supplierPrice: supplierItem.supplierPrice,
            shopPrice: shopItem.price,
            netProfit: (shopItem.price - supplierItem.supplierPrice) * item.amount,
            availableStock: shopItem.stock,
            amount: item.amount,
        });
    }
    return await addOrderRepository(detailedOrder);
};

export const getMonthlyRevenue = async () => {
    return await getMonthlyRevenueRepository();
};

export const getWeeklyCategory = async () => {
    return await getWeeklyCategoryRepository();
};

export const getDailyItem = async () => {
    const item = await getDailyItemRepository();
    if (item?._id) {
        const supplierItem = await findSupplierItemById(item._id);
        if (supplierItem?.itemName) {
            return { itemName: supplierItem.itemName };
        }
        return;
    }
    return;
};
