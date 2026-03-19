import { Order, OrderStatus } from '../../core/models/order.model';

export interface OrdersFilter {
  status: OrderStatus | 'all';
  client: string;
  dateFrom: string | null;
  dateTo: string | null;
  search: string;
}

export interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  filter: OrdersFilter;
}

export const initialOrdersState: OrdersState = {
  orders: [],
  loading: false,
  error: null,
  filter: {
    status: 'all',
    client: '',
    dateFrom: null,
    dateTo: null,
    search: ''
  }
};
