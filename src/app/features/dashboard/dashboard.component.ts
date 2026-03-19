import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { UiIconComponent, UiIconName } from '../../shared/components/ui-icon/ui-icon.component';
import { AppState } from '../../store/app.state';
import {
  selectCompletedRate,
  selectPendingCount,
  selectRecentOrders,
  selectTotalOrders,
  selectTotalRevenue,
  statusBadgeColor
} from '../../store/orders/orders.selectors';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, UiIconComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private readonly store = inject<Store<AppState>>(Store);

  readonly totalOrders$ = this.store.select(selectTotalOrders);
  readonly totalRevenue$ = this.store.select(selectTotalRevenue);
  readonly pendingCount$ = this.store.select(selectPendingCount);
  readonly completedRate$ = this.store.select(selectCompletedRate);
  readonly recentOrders$ = this.store.select(selectRecentOrders);

  readonly cards$ = this.store.select(selectTotalOrders).pipe(
    map(() => [
      { title: 'Total pedidos', icon: 'kpi-orders' as UiIconName, value$: this.totalOrders$, tone: 'blue' },
      { title: 'Ingresos', icon: 'kpi-revenue' as UiIconName, value$: this.totalRevenue$, tone: 'green' },
      { title: 'Pendientes', icon: 'kpi-pending' as UiIconName, value$: this.pendingCount$, tone: 'amber' },
      { title: 'Tasa completado', icon: 'kpi-rate' as UiIconName, value$: this.completedRate$, tone: 'indigo' }
    ])
  );

  getStatusClass(status: 'pendiente' | 'en_proceso' | 'entregado' | 'cancelado'): string {
    const color = statusBadgeColor(status);
    return color ? `status-${color}` : 'status-muted';
  }
}
