export interface Client {
  id: string;
  firstnames: string;
  lastnames: string;
  totalPurchases: number;
  registeredAt: Date;
  updatedAt: Date;
  status: boolean;
}
