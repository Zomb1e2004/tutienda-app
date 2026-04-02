import { dbPromise } from "../../config/database/database.config";

export const dbService = {
  async save<T>(store: string, data: T) {
    const db = await dbPromise;
    return db.put(store, data);
  },

  async getAll<T>(store: string): Promise<T[]> {
    const db = await dbPromise;
    return db.getAll(store);
  },

  async getById<T>(store: string, id: string): Promise<T | undefined> {
    const db = await dbPromise;
    return db.get(store, id);
  },

  async remove(store: string, id: string) {
    const db = await dbPromise;
    return db.delete(store, id);
  },
};
