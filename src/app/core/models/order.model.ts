export type OrderStatus = 'pendiente' | 'en_proceso' | 'entregado' | 'cancelado';

export interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  client: string;
  clientEmail: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  assignedTo: number;
  notes?: string;
}

export const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pendiente: ['en_proceso', 'cancelado'],
  en_proceso: ['entregado', 'cancelado'],
  entregado: [],
  cancelado: []
};
