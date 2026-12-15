import { Item } from "../entities/item";

export const createItem = async (item) => {
    return await Item.create(item);
};
