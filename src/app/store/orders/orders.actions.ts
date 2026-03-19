import { createAction, props } from '@ngrx/store';
import { Order, OrderStatus } from '../../core/models/order.model';
import { OrdersFilter } from './orders.state';

export const loadOrders = createAction('[Orders] Load Orders');
export const loadOrdersSuccess = createAction('[Orders] Load Orders Success', props<{ orders: Order[] }>());
export const loadOrdersFailure = createAction('[Orders] Load Orders Failure', props<{ error: string }>());

export const addOrder = createAction('[Orders] Add Order', props<{ order: Partial<Order> }>());
export const addOrderSuccess = createAction('[Orders] Add Order Success', props<{ order: Order }>());
export const addOrderFailure = createAction('[Orders] Add Order Failure', props<{ error: string }>());

export const updateOrder = createAction('[Orders] Update Order', props<{ order: Order }>());
export const updateOrderSuccess = createAction('[Orders] Update Order Success', props<{ order: Order }>());
export const updateOrderFailure = createAction('[Orders] Update Order Failure', props<{ error: string }>());

export const updateOrderStatus = createAction(
  '[Orders] Update Order Status',
  props<{ id: string; status: OrderStatus }>()
);

export const deleteOrder = createAction('[Orders] Delete Order', props<{ id: string }>());
export const deleteOrderSuccess = createAction('[Orders] Delete Order Success', props<{ id: string }>());
export const deleteOrderFailure = createAction('[Orders] Delete Order Failure', props<{ error: string }>());

export const setFilter = createAction('[Orders] Set Filter', props<{ filter: Partial<OrdersFilter> }>());
export const resetFilter = createAction('[Orders] Reset Filter');
