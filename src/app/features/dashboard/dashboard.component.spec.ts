import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { firstValueFrom } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import {
  selectCompletedRate,
  selectPendingCount,
  selectRecentOrders,
  selectTotalOrders,
  selectTotalRevenue
} from '../../store/orders/orders.selectors';

describe('DashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideMockStore({
          selectors: [
            { selector: selectTotalOrders, value: 12 },
            { selector: selectTotalRevenue, value: 8300 },
            { selector: selectPendingCount, value: 4 },
            { selector: selectCompletedRate, value: 66.6 },
            { selector: selectRecentOrders, value: [] }
          ]
        })
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should expose 4 dashboard cards', async () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;

    const cards = await firstValueFrom(component.cards$);

    expect(cards.length).toBe(4);
    expect(cards[0].title).toBe('Total pedidos');
  });

  it('should return proper class for status badges', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const component = fixture.componentInstance;

    expect(component.getStatusClass('pendiente')).toBe('status-warning');
    expect(component.getStatusClass('en_proceso')).toBe('status-accent');
    expect(component.getStatusClass('entregado')).toBe('status-primary');
    expect(component.getStatusClass('cancelado')).toBe('status-muted');
  });
});
