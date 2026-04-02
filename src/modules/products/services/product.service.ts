import { dbService } from "../../../shared/services/base.service";

import type { Product } from "../models/product.model";

const store = "products";

export const productService = {
  getAll: () => {
    return dbService.getAll<Product>(store);
  },

  getById: (id: string) => {
    return dbService.getById<Product>(store, id);
  },

  async getFirst(limit: number = 10) {
    const products = await dbService.getAll<Product>(store);

    return products
      .sort(
        (a, b) =>
          new Date(b.registeredAt).getTime() -
          new Date(a.registeredAt).getTime(),
      )
      .slice(0, limit);
  },

  async save(product: Product) {
    const products = await dbService.getAll<Product>(store);
    const existingProduct = products.find((p) => p.name === product.name);

    if (existingProduct)
      throw new Error("Ya existe un producto con este nombre.");

    return dbService.save(store, product);
  },

  async getByName(name: string) {
    const products = await dbService.getAll<Product>(store);

    const search = name.toLowerCase().trim();

    return products.find((p) => p.name.toLowerCase().includes(search));
  },

  async allWithLowStock() {
    const products = await dbService.getAll<Product>(store);

    return products.filter((product) => product.stock <= 5);
  },

  async update(id: string, data: Partial<Product>) {
    const product = await dbService.getById<Product>(store, id);

    if (!product) throw new Error("Producto inexistente.");

    const updated: Product = {
      ...product,
      ...data,
    };

    return dbService.save(store, updated);
  },

  async remove(id: string) {
    const product = await dbService.getById<Product>(store, id);

    if (!product) throw new Error("Producto inexistente.");

    dbService.remove(store, product.id);
  },

  async topProfitableProducts() {
    const products = await dbService.getAll<Product>(store);

    return products
      .sort((a, b) => {
        const marginA = a.salePrice - a.purchasePrice;
        const marginB = b.salePrice - b.purchasePrice;
        return marginB - marginA;
      })
      .slice(0, 5);
  },

  async unpopularProducts() {
    const products = await dbService.getAll<Product>(store);

    return products.filter((product) => product.totalSales <= 5);
  },

  async popularProducts() {
    const products = await dbService.getAll<Product>(store);

    return products.filter((product) => product.totalSales > 6);
  },
};
