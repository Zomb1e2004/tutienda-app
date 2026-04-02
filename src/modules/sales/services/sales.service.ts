import { dbService } from "../../../shared/services/base.service";
import { productService } from "../../products/services/product.service";
import { clientService } from "../../clients/services/client.service";

import type { Sale } from "../models/sale.model";

const store = "sales";

export const saleService = {
  getAll: () => {
    return dbService.getAll<Sale>(store);
  },

  async save(sale: Sale) {
    const savedSale = await dbService.save(store, sale);

    const client = await clientService.getById(sale.clientId);
    if (!client) throw new Error("Cliente inexistente.");

    await clientService.update(client.id, {
      totalPurchases: client.totalPurchases + 1,
    });

    for (const item of sale.products) {
      const product = await productService.getById(item.productId);

      if (!product) continue;

      await productService.update(product.id, {
        totalSales: product.totalSales + item.quantity,
        stock: product.stock - item.quantity,
      });
    }

    return savedSale;
  },

  async update(id: string, data: Partial<Sale>) {
    const product = await dbService.getById<Sale>(store, id);

    if (!product) throw new Error("Venta inexistente.");

    const updated: Sale = {
      ...product,
      ...data,
    };

    return dbService.save(store, updated);
  },

  async remove(saleId: string) {
    const sale = await dbService.getById<Sale>(store, saleId);
    if (!sale) throw new Error("Venta inexistente.");

    for (const item of sale.products) {
      const product = await productService.getById(item.productId);
      if (!product) continue;

      await productService.update(product.id, {
        stock: product.stock + item.quantity,
        totalSales: Math.max(product.totalSales - item.quantity, 0),
      });
    }

    await dbService.remove(store, saleId);
  },
};
