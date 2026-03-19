import { Order, OrderItem } from '../../core/models/order.model';
import { MOCK_ORDERS } from '../../mocks/orders.mock';
import { deepClone } from '../shared/http-mock.utils';

let ordersDb: Order[] = deepClone(MOCK_ORDERS);

export function listOrders(): Order[] {
  return deepClone(ordersDb);
}

export function createOrder(payload: Partial<Order>): Order {
  const items = normalizeItems(payload.items);
  const now = new Date().toISOString();

  const order: Order = {
    id: payload.id ?? getNextOrderId(),
    client: payload.client ?? 'Cliente sin nombre',
    clientEmail: payload.clientEmail ?? 'cliente@demo.com',
    items,
    total: typeof payload.total === 'number' ? payload.total : calculateTotal(items),
    status: payload.status ?? 'pendiente',
    createdAt: payload.createdAt ?? now,
    updatedAt: now,
    assignedTo: payload.assignedTo ?? 2,
    notes: payload.notes
  };

  ordersDb = [order, ...ordersDb];
  return deepClone(order);
}

export function updateOrder(orderId: string, payload: Partial<Order>): Order | null {
  const index = ordersDb.findIndex((order) => order.id === orderId);
  if (index === -1) {
    return null;
  }

  const previousOrder = ordersDb[index];
  const items = normalizeItems(payload.items ?? previousOrder.items);

  const updatedOrder: Order = {
    ...previousOrder,
    ...payload,
    id: orderId,
    items,
    total: typeof payload.total === 'number' ? payload.total : calculateTotal(items),
    updatedAt: new Date().toISOString()
  };

  ordersDb[index] = updatedOrder;
  return deepClone(updatedOrder);
}

export function removeOrder(orderId: string): boolean {
  const currentLength = ordersDb.length;
  ordersDb = ordersDb.filter((order) => order.id !== orderId);
  return ordersDb.length < currentLength;
}

export function resetOrdersRepository(seed: Order[] = MOCK_ORDERS): void {
  ordersDb = deepClone(seed);
}

function calculateTotal(items: OrderItem[]): number {
  return items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
}

function normalizeItems(items?: Partial<OrderItem>[]): OrderItem[] {
  if (!items?.length) {
    return [];
  }

  return items.map((item) => ({
    productName: item.productName ?? 'Producto sin nombre',
    quantity: Number(item.quantity ?? 0),
    unitPrice: Number(item.unitPrice ?? 0)
  }));
}

function getNextOrderId(): string {
  const maxNumericId = ordersDb.reduce((max, order) => {
    const numericPart = Number(order.id.replace('ORD-', ''));
    return Number.isFinite(numericPart) ? Math.max(max, numericPart) : max;
  }, 0);

  return `ORD-${String(maxNumericId + 1).padStart(3, '0')}`;
}
