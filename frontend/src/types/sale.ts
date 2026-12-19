export interface SaleItem {
  id: string;
  itemName: string;
  price: number;
  stock: number;
  quantity: number;
  saledItemAmount: number;
}

export interface CreateSalePayload {
  saledItems: SaleItem[];
  customerName: string;
  totalQuantity: number;
  totalAmount: number;
}
