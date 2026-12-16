import { Item } from "../entities/item";

export const createItem = async (item) => {
    return await Item.create(item);
};

export const updateItem = async (name, itemData) => {
    return await Item.findOneAndUpdate({ name: name }, { $set: itemData });
};
