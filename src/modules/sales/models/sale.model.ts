import type { SaleDetail } from "./saleDetail.model";

export interface Sale {
  id: string;
  clientId: string;
  clientName: string;
  products: SaleDetail[];
  total: number;
  registeredAt: Date;
  updatedAt: Date;
}
