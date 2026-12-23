import { Item } from "../entities/item";
import { joiOrder, Order } from "../entities/order";

export const addOrder = async (order: joiOrder) => {
    const newOrder = await Order.create(order);

    for (const item of order.items) {
        await Item.findByIdAndUpdate(item.shopItem, {
            $inc: { stock: -item.amount },
        });
    }

    return newOrder;
};

export const getMonthlyRevenue = async () => {
    const monthAgo = new Date();
    monthAgo.setDate(monthAgo.getDate() - 30);
    const result = await Order.aggregate([
        {
            $match: {
                date: { $gte: monthAgo },
            },
        },
        {
            $unwind: "$items",
        },
        {
            $group: {
                _id: null,
                totalRevenue: {
                    $sum: { $multiply: ["$items.shopPrice", "$items.amount"] },
                },
            },
        },
        {
            $unset: "_id",
        },
    ]);
    return result[0];
};

export const getWeeklyCategory = async () => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const result = await Order.aggregate([
        {
            $match: {
                date: { $gte: weekAgo },
            },
        },
        {
            $unwind: "$items",
        },
        {
            $group: {
                _id: "$items.category",
                totalProfit: {
                    $sum: { $multiply: ["$items.netProfit", "$items.amount"] },
                },
            },
        },
        { $sort: { totalProfit: -1 } },
        { $limit: 1 },
        {
            $unset: "totalProfit",
        },
    ]);
    return result[0];
};

export const getDailyItem = async () => {
    const dayAgo = new Date();
    dayAgo.setDate(dayAgo.getDate() - 1);
    const result = await Order.aggregate([
        {
            $match: {
                date: { $gte: dayAgo },
            },
        },
        {
            $unwind: "$items",
        },
        {
            $group: {
                _id: "$items.supplierItem",
                totalProfit: {
                    $sum: { $multiply: ["$items.netProfit", "$items.amount"] },
                },
            },
        },
        { $sort: { totalProfit: -1 } },
        { $limit: 1 },
        {
            $unset: "totalProfit",
        },
    ]);
    return result[0];
};
