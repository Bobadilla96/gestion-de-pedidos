import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ActionsSubject } from '@ngrx/store';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { OrderListComponent } from './order-list.component';
import {
  deleteOrder,
  deleteOrderSuccess,
  loadOrders,
  resetFilter
} from '../../../store/orders/orders.actions';
import { Order } from '../../../core/models/order.model';
import * as selectors from '../../../store/orders/orders.selectors';
import { UiFeedbackService } from '../../../core/services/ui-feedback.service';

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [{ productName: 'Laptop', quantity: 2, unitPrice: 1200 }],
    total: 2400,
    status: 'pendiente',
    createdAt: '2026-03-10T08:00:00.000Z',
    updatedAt: '2026-03-10T08:00:00.000Z',
    assignedTo: 2
  }
];

describe('OrderListComponent', () => {
  let store: MockStore;
  let actionsSubject: ActionsSubject;
  let routerSpy: Pick<Router, 'navigate'>;
  let feedbackSpy: Pick<UiFeedbackService, 'show'>;

  beforeEach(async () => {
    routerSpy = { navigate: jest.fn() };
    actionsSubject = new ActionsSubject();
    feedbackSpy = { show: jest.fn() };

    await TestBed.configureTestingModule({
      imports: [OrderListComponent],
      providers: [
        provideNoopAnimations(),
        provideMockStore({
          selectors: [
            { selector: selectors.selectFilteredOrders, value: MOCK_ORDERS },
            { selector: selectors.selectOrdersLoading, value: false }
          ]
        }),
        { provide: Router, useValue: routerSpy },
        { provide: UiFeedbackService, useValue: feedbackSpy },
        { provide: ActionsSubject, useValue: actionsSubject }
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
  });

  it('should dispatch loadOrders on init', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderListComponent);

    fixture.detectChanges();

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain(loadOrders.type);
  });

  it('should dispatch setFilter when filter form changes', async () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderListComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    component.filterForm.patchValue({ search: 'abc' });
    await new Promise((resolve) => setTimeout(resolve, 250));

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain('[Orders] Set Filter');
  });

  it('should dispatch resetFilter on clearFilters', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderListComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.clearFilters();

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain(resetFilter.type);
  });

  it('should navigate to detail on goToDetail', () => {
    const fixture = TestBed.createComponent(OrderListComponent);
    const component = fixture.componentInstance;

    component.goToDetail('ORD-001');

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/pedidos', 'ORD-001']);
  });

  it('should delete order and show success feedback', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);

    const fixture = TestBed.createComponent(OrderListComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.delete(MOCK_ORDERS[0]);

    actionsSubject.next(deleteOrderSuccess({ id: 'ORD-001' }));

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(confirmSpy).toHaveBeenCalled();
    expect(calledActionTypes).toContain(deleteOrder.type);
    expect(feedbackSpy.show).toHaveBeenCalledWith('Pedido eliminado.', 'success', 3000);

    confirmSpy.mockRestore();
  });
});
