import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { ActionsSubject } from '@ngrx/store';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { OrderFormComponent } from './order-form.component';
import { addOrder, addOrderSuccess, loadOrders } from '../../../store/orders/orders.actions';
import * as selectors from '../../../store/orders/orders.selectors';

describe('OrderFormComponent', () => {
  let store: MockStore;
  let actionsSubject: ActionsSubject;
  let router: Router;

  beforeEach(async () => {
    actionsSubject = new ActionsSubject();

    await TestBed.configureTestingModule({
      imports: [OrderFormComponent],
      providers: [
        provideRouter([]),
        provideNoopAnimations(),
        provideMockStore({
          selectors: [{ selector: selectors.selectAllOrders, value: [] }]
        }),
        { provide: ActionsSubject, useValue: actionsSubject },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({})
            }
          }
        }
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    router = TestBed.inject(Router);
  });

  it('should dispatch loadOrders on init', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderFormComponent);

    fixture.detectChanges();

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain(loadOrders.type);
  });

  it('should add and remove items', () => {
    const fixture = TestBed.createComponent(OrderFormComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();

    expect(component.itemsFormArray.length).toBe(1);

    component.addItem();
    expect(component.itemsFormArray.length).toBe(2);

    component.removeItem(0);
    expect(component.itemsFormArray.length).toBe(1);

    component.removeItem(0);
    expect(component.itemsFormArray.length).toBe(1);
  });

  it('should not dispatch addOrder when form is invalid', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const fixture = TestBed.createComponent(OrderFormComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.save();

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).not.toContain(addOrder.type);
  });

  it('should dispatch addOrder and react to success', fakeAsync(() => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    const fixture = TestBed.createComponent(OrderFormComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.form.patchValue({
      client: 'Empresa ABC',
      clientEmail: 'contacto@abc.com',
      notes: 'Nota test'
    });

    const item = component.itemsFormArray.at(0);
    item.get('productName')?.setValue('Laptop');
    item.get('quantity')?.setValue(2);
    item.get('unitPrice')?.setValue(1200);

    component.save();
    actionsSubject.next(
      addOrderSuccess({
        order: {
          id: 'ORD-001',
          client: 'Empresa ABC',
          clientEmail: 'contacto@abc.com',
          items: [{ productName: 'Laptop', quantity: 2, unitPrice: 1200 }],
          total: 2400,
          status: 'pendiente',
          createdAt: '2026-03-10T08:00:00.000Z',
          updatedAt: '2026-03-10T08:00:00.000Z',
          assignedTo: 2,
          notes: 'Nota test'
        }
      })
    );

    tick(360);

    const calledActionTypes = dispatchSpy.mock.calls.map(([action]) => action.type);
    expect(calledActionTypes).toContain(addOrder.type);
    expect(component.formMessage()).toBe('Pedido guardado correctamente.');
    expect(component.formMessageType()).toBe('success');
    expect(navigateSpy).toHaveBeenCalledWith(['/pedidos']);
  }));
});