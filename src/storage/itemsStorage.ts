import AsyncStorage from "@react-native-async-storage/async-storage";
import { FilterStatus } from "../types/FilterStatus";

const ITEMS_STORAGE_KEY = "@shopping-list:items";

export type ItemStorage ={
    id: string; 
    status: FilterStatus;
    item: string;
}

async function getItems(): Promise<ItemStorage[]>{
    try{
        const storage = await AsyncStorage.getItem(ITEMS_STORAGE_KEY);
        return storage ? JSON.parse(storage) : [];
    }
    catch (error) {
        throw new Error("Não foi possível carregar os itens." + error);
    }
}

async function getByStatus ( status: FilterStatus): Promise<ItemStorage[]> {
    const items = await getItems();
    return items.filter((item) => item.status === status);
}
async function save(items: ItemStorage[]): Promise<void>{
    try{
        await AsyncStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    }
    catch (error) {
        throw new Error("Não foi possível salvar os itens." + error);
    }

}
    async function add(newItem:ItemStorage): Promise<ItemStorage[]>{
        const items = await getItems();
        const itemsUpdated = [...items, newItem];
        await save(itemsUpdated);
        return itemsUpdated;
        
    }

async function remove(id:string): Promise<void>{
    const items = await getItems();
    const itemsUpdated = items.filter((item) => item.id !== id);
    await save(itemsUpdated);
}

async function clearAll(): Promise<void>{
    try {
        await AsyncStorage.removeItem(ITEMS_STORAGE_KEY);
    } catch (error) {
        throw new Error("Não foi possível limpar os itens." + error);
    }
}
async function togleStatus(id: string): Promise<void> {
    const items = await getItems();
    const updatedItems = items.map((item) => 
        item.id === id 
        ?{
            ...item,
            status:
             item.status === FilterStatus.PENDING
            ? FilterStatus.DONE
            : FilterStatus.PENDING,
        }
        : item
    );
    await save(updatedItems);
}

export const itemsStorage = {
    getItems,
    getByStatus,
    add,
    remove,
    clearAll,
    togleStatus
}