import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { ActionsSubject } from '@ngrx/store';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { of } from 'rxjs';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { OrderDetailComponent } from './order-detail.component';
import { Order } from '../../../core/models/order.model';
import { loadOrders, updateOrder, updateOrderSuccess } from '../../../store/orders/orders.actions';
import * as selectors from '../../../store/orders/orders.selectors';
import { UiFeedbackService } from '../../../core/services/ui-feedback.service';

const ORDER_MOCK: Order = {
  id: 'ORD-001',
  client: 'Empresa ABC',
  clientEmail: 'contacto@abc.com',
  items: [{ productName: 'Laptop', quantity: 2, unitPrice: 1200 }],
  total: 2400,
  status: 'pendiente',
  createdAt: '2026-03-10T08:00:00.000Z',
  updatedAt: '2026-03-10T08:00:00.000Z',
  assignedTo: 2
};

describe('OrderDetailComponent', () => {
  let store: MockStore;
  let actionsSubject: ActionsSubject;
  let feedbackSpy: Pick<UiFeedbackService, 'show'>;

  beforeEach(async () => {
    actionsSubject = new ActionsSubject();
    feedbackSpy = { show: jest.fn() };

    await TestBed.configureTestingModule({
      imports: [OrderDetailComponent],
      providers: [
        provideNoopAnimations(),
        provideMockStore({
          selectors: [{ selector: selectors.selectOrderById('ORD-001'), value: ORDER_MOCK }]
        }),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 'ORD-001' }))
          }
        },
        { provide: ActionsSubject, useValue: actionsSubject },
        { provide: UiFeedbackService, useValue: feedbackSpy }
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
  });

  it('should dispatch loadOrders on init', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderDetailComponent);

    fixture.detectChanges();

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain(loadOrders.type);
  });

  it('should validate transitions correctly', () => {
    const fixture = TestBed.createComponent(OrderDetailComponent);
    const component = fixture.componentInstance;

    expect(component.canTransition(ORDER_MOCK, 'en_proceso')).toBe(true);
    expect(component.canTransition(ORDER_MOCK, 'entregado')).toBe(false);
  });

  it('should dispatch updateOrder on confirmed status change', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);

    const fixture = TestBed.createComponent(OrderDetailComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.changeStatus(ORDER_MOCK, 'en_proceso');

    actionsSubject.next(updateOrderSuccess({ order: { ...ORDER_MOCK, status: 'en_proceso' } }));

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(confirmSpy).toHaveBeenCalled();
    expect(calledActionTypes).toContain(updateOrder.type);
    expect(feedbackSpy.show).toHaveBeenCalledWith('Estado actualizado correctamente.', 'success', 3000);

    confirmSpy.mockRestore();
  });
});