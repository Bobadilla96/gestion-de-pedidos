import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Order, OrderStatus } from '../../core/models/order.model';
import { OrdersState } from './orders.state';

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pendiente: 'Pendiente',
  en_proceso: 'En proceso',
  entregado: 'Entregado',
  cancelado: 'Cancelado'
};

export const selectOrdersState = createFeatureSelector<OrdersState>('orders');

export const selectAllOrders = createSelector(selectOrdersState, (state) => state.orders);
export const selectOrdersLoading = createSelector(selectOrdersState, (state) => state.loading);
export const selectOrdersError = createSelector(selectOrdersState, (state) => state.error);
export const selectOrdersFilter = createSelector(selectOrdersState, (state) => state.filter);

export const selectFilteredOrders = createSelector(
  selectAllOrders,
  selectOrdersFilter,
  (orders, filter) => {
    const search = filter.search.trim().toLowerCase();

    return orders.filter((order) => {
      const statusMatches = filter.status === 'all' || order.status === filter.status;
      const clientMatches = !filter.client || order.client.toLowerCase().includes(filter.client.toLowerCase());
      const searchMatches =
        !search ||
        order.id.toLowerCase().includes(search) ||
        order.client.toLowerCase().includes(search) ||
        order.clientEmail.toLowerCase().includes(search);

      const createdAtDate = new Date(order.createdAt);
      const dateFromMatches = !filter.dateFrom || createdAtDate >= new Date(filter.dateFrom);
      const dateToMatches = !filter.dateTo || createdAtDate <= new Date(filter.dateTo);

      return statusMatches && clientMatches && searchMatches && dateFromMatches && dateToMatches;
    });
  }
);

export const selectOrderById = (id: string) =>
  createSelector(selectAllOrders, (orders) => orders.find((order) => order.id === id) ?? null);

export const selectTotalRevenue = createSelector(selectAllOrders, (orders) =>
  orders.reduce((acc, order) => acc + order.total, 0)
);

export const selectOrdersByStatus = createSelector(selectAllOrders, (orders) => {
  const statusList: OrderStatus[] = ['pendiente', 'en_proceso', 'entregado', 'cancelado'];

  return statusList.map((status) => ({
    name: ORDER_STATUS_LABELS[status],
    value: orders.filter((order) => order.status === status).length
  }));
});

export const selectRevenueByDay = createSelector(selectAllOrders, (orders) => {
  const days: { name: string; value: number }[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i -= 1) {
    const day = new Date(now);
    day.setDate(now.getDate() - i);
    const dayKey = day.toISOString().slice(0, 10);

    const value = orders
      .filter((order) => order.createdAt.slice(0, 10) === dayKey)
      .reduce((acc, order) => acc + order.total, 0);

    days.push({
      name: day.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' }),
      value
    });
  }

  return days;
});

export const selectRecentOrders = createSelector(selectAllOrders, (orders) =>
  [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5)
);

export const selectPendingCount = createSelector(
  selectAllOrders,
  (orders) => orders.filter((order) => order.status === 'pendiente').length
);

export const selectCompletedRate = createSelector(selectAllOrders, (orders) => {
  if (!orders.length) {
    return 0;
  }

  const delivered = orders.filter((order) => order.status === 'entregado').length;
  return (delivered / orders.length) * 100;
});

export const selectTotalOrders = createSelector(selectAllOrders, (orders) => orders.length);

export const selectTopClients = createSelector(selectAllOrders, (orders) => {
  const clientRevenue = new Map<string, number>();

  orders.forEach((order) => {
    clientRevenue.set(order.client, (clientRevenue.get(order.client) ?? 0) + order.total);
  });

  return Array.from(clientRevenue.entries())
    .map(([client, total]) => ({ client, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);
});

export function orderStatusLabel(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}

export function statusBadgeColor(status: OrderStatus): string {
  switch (status) {
    case 'pendiente':
      return 'warning';
    case 'en_proceso':
      return 'accent';
    case 'entregado':
      return 'primary';
    default:
      return '';
  }
}

export function calculateOrderTotal(order: Order): number {
  return order.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
}
