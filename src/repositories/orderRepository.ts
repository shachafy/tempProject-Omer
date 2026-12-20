import { joiOrder, Order } from "../entities/order";

export const addOrder = async (order: joiOrder) => {
    return await Order.create(order);
};
