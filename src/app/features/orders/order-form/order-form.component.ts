import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Store, ActionsSubject } from '@ngrx/store';
import { ofType } from '@ngrx/effects';
import { debounceTime, map, startWith, take } from 'rxjs';
import { AppState } from '../../../store/app.state';
import {
  addOrder,
  addOrderFailure,
  addOrderSuccess,
  loadOrders,
  updateOrder,
  updateOrderFailure,
  updateOrderSuccess
} from '../../../store/orders/orders.actions';
import { selectAllOrders, selectOrderById } from '../../../store/orders/orders.selectors';
import { Order, OrderItem, OrderStatus } from '../../../core/models/order.model';
import { MOCK_CLIENTS } from '../../../mocks/clients.mock';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.scss'
})
export class OrderFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject<Store<AppState>>(Store);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly actionsSubject = inject(ActionsSubject);
  private readonly destroyRef = inject(DestroyRef);

  readonly isEditMode = signal(false);
  readonly saving = signal(false);
  readonly selectedOrder = signal<Order | null>(null);
  readonly orderIdPreview = signal('ORD-001');
  readonly formMessage = signal('');
  readonly formMessageType = signal<'success' | 'error'>('success');

  readonly form = this.fb.group({
    client: ['', [Validators.required]],
    clientEmail: ['', [Validators.required, Validators.email]],
    notes: [''],
    items: this.fb.array([this.createItemFormGroup()])
  });

  readonly totalAmount$ = this.form.valueChanges.pipe(
    startWith(this.form.getRawValue()),
    map(() => this.calculateCurrentTotal())
  );

  readonly filteredClients$ = this.form.controls.client.valueChanges.pipe(
    startWith(this.form.controls.client.value ?? ''),
    debounceTime(120),
    map((inputValue) => {
      const query = (inputValue ?? '').toLowerCase().trim();
      if (!query) {
        return MOCK_CLIENTS;
      }

      return MOCK_CLIENTS.filter((client) => client.name.toLowerCase().includes(query));
    })
  );

  get itemsFormArray(): FormArray {
    return this.form.controls.items as FormArray;
  }

  ngOnInit(): void {
    this.store.dispatch(loadOrders());

    this.store
      .select(selectAllOrders)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((orders) => {
        this.orderIdPreview.set(this.calculateNextId(orders));
      });

    this.form.controls.client.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((clientName) => {
      const match = MOCK_CLIENTS.find((client) => client.name === clientName);
      if (match) {
        this.form.controls.clientEmail.setValue(match.email, { emitEvent: false });
      }
    });

    const orderId = this.route.snapshot.paramMap.get('id');
    if (!orderId) {
      return;
    }

    this.isEditMode.set(true);

    this.store
      .select(selectOrderById(orderId))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((order) => {
        if (!order) {
          return;
        }

        this.selectedOrder.set(order);
        this.patchOrder(order);
      });
  }

  addItem(): void {
    this.itemsFormArray.push(this.createItemFormGroup());
  }

  removeItem(index: number): void {
    if (this.itemsFormArray.length === 1) {
      return;
    }

    this.itemsFormArray.removeAt(index);
  }

  getItemSubtotal(index: number): number {
    const group = this.itemsFormArray.at(index);
    const quantity = Number(group.get('quantity')?.value ?? 0);
    const unitPrice = Number(group.get('unitPrice')?.value ?? 0);
    return quantity * unitPrice;
  }

  save(): void {
    if (this.form.invalid || this.itemsFormArray.length === 0) {
      this.form.markAllAsTouched();
      this.itemsFormArray.controls.forEach((group) => group.markAllAsTouched());
      return;
    }

    const currentOrder = this.selectedOrder();
    const payload = this.buildOrderPayload(currentOrder);

    this.saving.set(true);
    this.formMessage.set('');

    if (this.isEditMode()) {
      this.store.dispatch(updateOrder({ order: payload as Order }));
    } else {
      this.store.dispatch(addOrder({ order: payload }));
    }

    this.actionsSubject
      .pipe(
        ofType(addOrderSuccess, updateOrderSuccess, addOrderFailure, updateOrderFailure),
        take(1),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((action) => {
        if (action.type === addOrderSuccess.type || action.type === updateOrderSuccess.type) {
          this.saving.set(false);
          this.formMessageType.set('success');
          this.formMessage.set('Pedido guardado correctamente.');
          setTimeout(() => {
            void this.router.navigate(['/pedidos']);
          }, 350);
          return;
        }

        this.saving.set(false);
        this.formMessageType.set('error');
        this.formMessage.set('No se pudo guardar el pedido.');
      });
  }

  private buildOrderPayload(currentOrder: Order | null): Partial<Order> {
    const raw = this.form.getRawValue();
    const items = (raw.items ?? []).map(
      (item) =>
        ({
          productName: item.productName ?? '',
          quantity: Number(item.quantity ?? 0),
          unitPrice: Number(item.unitPrice ?? 0)
        }) satisfies OrderItem
    );

    const total = items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
    const now = new Date().toISOString();

    return {
      id: currentOrder?.id,
      client: raw.client ?? '',
      clientEmail: raw.clientEmail ?? '',
      items,
      total,
      status: (currentOrder?.status ?? 'pendiente') as OrderStatus,
      createdAt: currentOrder?.createdAt ?? now,
      updatedAt: now,
      assignedTo: currentOrder?.assignedTo ?? 2,
      notes: raw.notes?.trim() ? raw.notes.trim() : undefined
    };
  }

  private patchOrder(order: Order): void {
    this.form.patchValue({
      client: order.client,
      clientEmail: order.clientEmail,
      notes: order.notes ?? ''
    });

    this.itemsFormArray.clear();
    order.items.forEach((item) => {
      this.itemsFormArray.push(this.createItemFormGroup(item));
    });
  }

  private createItemFormGroup(item?: Partial<OrderItem>) {
    return this.fb.group({
      productName: [item?.productName ?? '', [Validators.required]],
      quantity: [item?.quantity ?? 1, [Validators.required, Validators.min(1)]],
      unitPrice: [item?.unitPrice ?? 1, [Validators.required, Validators.min(1)]]
    });
  }

  private calculateCurrentTotal(): number {
    return this.itemsFormArray.controls.reduce((acc, group) => {
      const quantity = Number(group.get('quantity')?.value ?? 0);
      const unitPrice = Number(group.get('unitPrice')?.value ?? 0);
      return acc + quantity * unitPrice;
    }, 0);
  }

  private calculateNextId(orders: Order[]): string {
    const maxId = orders.reduce((max, order) => {
      const parsed = Number(order.id.replace('ORD-', ''));
      if (!Number.isFinite(parsed)) {
        return max;
      }

      return parsed > max ? parsed : max;
    }, 0);

    return `ORD-${String(maxId + 1).padStart(3, '0')}`;
  }
}
