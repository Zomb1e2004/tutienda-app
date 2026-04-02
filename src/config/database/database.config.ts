import { openDB, type IDBPDatabase } from "idb";

const DB_NAME = "tutienda-db";
const VERSION = 1;

const STORES = [
  { name: "products", options: { keyPath: "id" } },
  { name: "clients", options: { keyPath: "id" } },
  { name: "sales", options: { keyPath: "id" } },
];

export const dbPromise = openDB(DB_NAME, VERSION, {
  upgrade(db: IDBPDatabase) {
    for (const store of STORES) {
      if (!db.objectStoreNames.contains(store.name)) {
        db.createObjectStore(store.name, store.options);
      }
    }
  },
});
