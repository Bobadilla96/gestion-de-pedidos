import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { OrdersService } from '../../core/services/orders.service';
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
  updateOrder,
  updateOrderFailure,
  updateOrderSuccess
} from './orders.actions';

@Injectable()
export class OrdersEffects {
  readonly loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadOrders),
      mergeMap(() =>
        this.ordersService.getOrders().pipe(
          map((orders) => loadOrdersSuccess({ orders })),
          catchError((error: Error) => of(loadOrdersFailure({ error: error.message })))
        )
      )
    )
  );

  readonly addOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(addOrder),
      mergeMap(({ order }) =>
        this.ordersService.addOrder(order).pipe(
          map((createdOrder) => addOrderSuccess({ order: createdOrder })),
          catchError((error: Error) => of(addOrderFailure({ error: error.message })))
        )
      )
    )
  );

  readonly updateOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(updateOrder),
      mergeMap(({ order }) =>
        this.ordersService.updateOrder(order).pipe(
          map((updatedOrder) => updateOrderSuccess({ order: updatedOrder })),
          catchError((error: Error) => of(updateOrderFailure({ error: error.message })))
        )
      )
    )
  );

  readonly deleteOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(deleteOrder),
      mergeMap(({ id }) =>
        this.ordersService.deleteOrder(id).pipe(
          map(() => deleteOrderSuccess({ id })),
          catchError((error: Error) => of(deleteOrderFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(private readonly actions$: Actions, private readonly ordersService: OrdersService) {}
}
