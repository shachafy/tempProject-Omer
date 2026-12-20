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
