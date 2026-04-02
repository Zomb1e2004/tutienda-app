export interface Product {
  id: string;
  name: string;
  status: boolean;
  totalSales: number;
  stock: number;
  initialStock: number;
  purchasePrice: number;
  salePrice: number;
  registeredAt: Date;
  updatedAt: Date;
}
