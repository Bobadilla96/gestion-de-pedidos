import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store, ActionsSubject } from '@ngrx/store';
import { ofType } from '@ngrx/effects';
import { map, switchMap, take } from 'rxjs';
import { AppState } from '../../../store/app.state';
import { loadOrders, updateOrder, updateOrderFailure, updateOrderSuccess } from '../../../store/orders/orders.actions';
import { orderStatusLabel, selectOrderById, statusBadgeColor } from '../../../store/orders/orders.selectors';
import { Order, OrderStatus, VALID_TRANSITIONS } from '../../../core/models/order.model';
import { UiFeedbackService } from '../../../core/services/ui-feedback.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent implements OnInit {
  private readonly store = inject<Store<AppState>>(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly feedback = inject(UiFeedbackService);
  private readonly actionsSubject = inject(ActionsSubject);
  private readonly destroyRef = inject(DestroyRef);

  readonly allStatuses: OrderStatus[] = ['pendiente', 'en_proceso', 'entregado', 'cancelado'];

  readonly order$ = this.route.paramMap.pipe(
    map((params) => params.get('id')),
    switchMap((id) => this.store.select(selectOrderById(id ?? '')))
  );

  ngOnInit(): void {
    this.store.dispatch(loadOrders());
  }

  statusText(status: OrderStatus): string {
    return orderStatusLabel(status);
  }

  badgeClass(status: OrderStatus): string {
    const color = statusBadgeColor(status);
    return color ? `status-${color}` : 'status-muted';
  }

  isCurrent(order: Order, status: OrderStatus): boolean {
    return order.status === status;
  }

  isReached(order: Order, status: OrderStatus): boolean {
    const indexCurrent = this.allStatuses.indexOf(order.status);
    const indexTarget = this.allStatuses.indexOf(status);
    return indexTarget <= indexCurrent;
  }

  canTransition(order: Order, nextStatus: OrderStatus): boolean {
    return VALID_TRANSITIONS[order.status].includes(nextStatus);
  }

  subtotal(quantity: number, unitPrice: number): number {
    return quantity * unitPrice;
  }

  changeStatus(order: Order, nextStatus: OrderStatus): void {
    if (!this.canTransition(order, nextStatus)) {
      return;
    }

    const confirmed = window.confirm(
      `El pedido ${order.id} pasara de ${this.statusText(order.status)} a ${this.statusText(nextStatus)}.`
    );

    if (!confirmed) {
      return;
    }

    this.store.dispatch(
      updateOrder({
        order: {
          ...order,
          status: nextStatus,
          updatedAt: new Date().toISOString()
        }
      })
    );

    this.actionsSubject
      .pipe(ofType(updateOrderSuccess, updateOrderFailure), take(1), takeUntilDestroyed(this.destroyRef))
      .subscribe((action) => {
        if (action.type === updateOrderSuccess.type) {
          this.feedback.show('Estado actualizado correctamente.', 'success', 3000);
          return;
        }

        this.feedback.show('No se pudo actualizar el estado.', 'error', 3500);
      });
  }
}