import { createReducer, on } from '@ngrx/store';
import {
  addOrder,
  addOrderFailure,
  addOrderSuccess,
  deleteOrder,
  deleteOrderFailure,
  deleteOrderSuccess,
  loadOrders,
  loadOrdersFailure,
  loadOrdersSuccess,
  resetFilter,
  setFilter,
  updateOrder,
  updateOrderFailure,
  updateOrderStatus,
  updateOrderSuccess
} from './orders.actions';
import { initialOrdersState } from './orders.state';

export const ordersReducer = createReducer(
  initialOrdersState,
  on(loadOrders, addOrder, updateOrder, deleteOrder, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    loading: false,
    error: null
  })),
  on(loadOrdersFailure, addOrderFailure, updateOrderFailure, deleteOrderFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(addOrderSuccess, (state, { order }) => ({
    ...state,
    orders: [order, ...state.orders],
    loading: false,
    error: null
  })),
  on(updateOrderSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map((currentOrder) => (currentOrder.id === order.id ? order : currentOrder)),
    loading: false,
    error: null
  })),
  on(updateOrderStatus, (state, { id, status }) => ({
    ...state,
    orders: state.orders.map((order) =>
      order.id === id
        ? {
            ...order,
            status,
            updatedAt: new Date().toISOString()
          }
        : order
    )
  })),
  on(deleteOrderSuccess, (state, { id }) => ({
    ...state,
    orders: state.orders.filter((order) => order.id !== id),
    loading: false,
    error: null
  })),
  on(setFilter, (state, { filter }) => ({
    ...state,
    filter: {
      ...state.filter,
      ...filter
    }
  })),
  on(resetFilter, (state) => ({
    ...state,
    filter: initialOrdersState.filter
  }))
);
