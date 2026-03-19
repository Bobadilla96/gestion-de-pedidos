import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ofType } from '@ngrx/effects';
import { ActionsSubject, Store } from '@ngrx/store';
import { debounceTime, distinctUntilChanged, map, startWith, take } from 'rxjs';
import { Order, OrderStatus } from '../../../core/models/order.model';
import { UiFeedbackService } from '../../../core/services/ui-feedback.service';
import { UiIconComponent } from '../../../shared/components/ui-icon/ui-icon.component';
import { AppState } from '../../../store/app.state';
import {
  deleteOrder,
  deleteOrderFailure,
  deleteOrderSuccess,
  loadOrders,
  resetFilter,
  setFilter
} from '../../../store/orders/orders.actions';
import { orderStatusLabel, selectFilteredOrders, selectOrdersLoading } from '../../../store/orders/orders.selectors';

type SortKey = 'id' | 'client' | 'total' | 'status' | 'createdAt';
type SortDirection = 'asc' | 'desc';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiIconComponent],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject<Store<AppState>>(Store);
  private readonly actionsSubject = inject(ActionsSubject);
  private readonly router = inject(Router);
  private readonly feedback = inject(UiFeedbackService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading$ = this.store.select(selectOrdersLoading);
  readonly allFilteredOrders = signal<Order[]>([]);
  readonly sortKey = signal<SortKey>('createdAt');
  readonly sortDirection = signal<SortDirection>('desc');
  readonly pageSize = signal(12);
  readonly pageIndex = signal(0);
  readonly pageSizeOptions = [8, 12, 24, 48];

  readonly filterForm = this.fb.group({
    status: ['all'],
    search: [''],
    dateFrom: [''],
    dateTo: ['']
  });

  readonly totalResults = computed(() => this.allFilteredOrders().length);

  readonly sortedOrders = computed(() => {
    const currentOrders = [...this.allFilteredOrders()];
    const key = this.sortKey();
    const direction = this.sortDirection();

    currentOrders.sort((a, b) => {
      const left = this.getSortableValue(a, key);
      const right = this.getSortableValue(b, key);
      if (left < right) {
        return direction === 'asc' ? -1 : 1;
      }
      if (left > right) {
        return direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return currentOrders;
  });

  readonly visibleOrders = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.sortedOrders().slice(start, start + this.pageSize());
  });

  readonly pageSummary = computed(() => {
    const total = this.totalResults();
    if (total === 0) {
      return { from: 0, to: 0, total: 0, maxPage: 0 };
    }

    const from = this.pageIndex() * this.pageSize() + 1;
    const to = Math.min(from + this.pageSize() - 1, total);
    const maxPage = Math.ceil(total / this.pageSize()) - 1;

    return { from, to, total, maxPage };
  });

  ngOnInit(): void {
    this.store.dispatch(loadOrders());

    this.store
      .select(selectFilteredOrders)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((orders) => {
        this.allFilteredOrders.set(orders);
        const maxPage = Math.max(Math.ceil(orders.length / this.pageSize()) - 1, 0);
        if (this.pageIndex() > maxPage) {
          this.pageIndex.set(maxPage);
        }
      });

    this.filterForm.valueChanges
      .pipe(
        startWith(this.filterForm.getRawValue()),
        debounceTime(160),
        map((formValue) => ({
          status: (formValue.status ?? 'all') as OrderStatus | 'all',
          search: (formValue.search ?? '').trim(),
          dateFrom: formValue.dateFrom ? `${formValue.dateFrom}T00:00:00.000Z` : null,
          dateTo: formValue.dateTo ? `${formValue.dateTo}T23:59:59.999Z` : null
        })),
        distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((filter) => {
        this.pageIndex.set(0);
        this.store.dispatch(setFilter({ filter }));
      });
  }

  clearFilters(): void {
    this.filterForm.reset({
      status: 'all',
      search: '',
      dateFrom: '',
      dateTo: ''
    });

    this.pageIndex.set(0);
    this.store.dispatch(resetFilter());
  }

  toggleSort(key: SortKey): void {
    if (this.sortKey() === key) {
      this.sortDirection.set(this.sortDirection() === 'asc' ? 'desc' : 'asc');
      return;
    }

    this.sortKey.set(key);
    this.sortDirection.set(key === 'createdAt' || key === 'total' ? 'desc' : 'asc');
  }

  previousPage(): void {
    if (this.pageIndex() === 0) {
      return;
    }

    this.pageIndex.set(this.pageIndex() - 1);
  }

  nextPage(): void {
    if (this.pageIndex() >= this.pageSummary().maxPage) {
      return;
    }

    this.pageIndex.set(this.pageIndex() + 1);
  }

  onPageSizeChange(value: string): void {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      return;
    }

    this.pageSize.set(parsed);
    this.pageIndex.set(0);
  }

  goToNewOrder(): void {
    void this.router.navigate(['/pedidos/nuevo']);
  }

  goToDetail(orderId: string): void {
    void this.router.navigate(['/pedidos', orderId]);
  }

  goToEdit(orderId: string): void {
    void this.router.navigate(['/pedidos', orderId, 'editar']);
  }

  delete(order: Order): void {
    const confirmed = window.confirm(`Eliminar ${order.id} de forma permanente?`);
    if (!confirmed) {
      return;
    }

    this.store.dispatch(deleteOrder({ id: order.id }));

    this.actionsSubject
      .pipe(ofType(deleteOrderSuccess, deleteOrderFailure), take(1), takeUntilDestroyed(this.destroyRef))
      .subscribe((action) => {
        if (action.type === deleteOrderSuccess.type) {
          this.feedback.show('Pedido eliminado.', 'success', 3000);
          return;
        }

        this.feedback.show('No se pudo eliminar el pedido.', 'error', 3500);
      });
  }

  label(status: OrderStatus): string {
    return orderStatusLabel(status);
  }

  sortIndicator(key: SortKey): SortDirection | 'none' {
    if (this.sortKey() !== key) {
      return 'none';
    }

    return this.sortDirection();
  }

  statusClass(status: OrderStatus): string {
    switch (status) {
      case 'pendiente':
        return 'bg-amber-100 text-amber-700';
      case 'en_proceso':
        return 'bg-blue-100 text-blue-700';
      case 'entregado':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  }

  private getSortableValue(order: Order, key: SortKey): string | number {
    if (key === 'createdAt') {
      return new Date(order.createdAt).getTime();
    }

    if (key === 'total') {
      return Number(order.total);
    }

    return (order[key] ?? '').toString().toLowerCase();
  }
}
