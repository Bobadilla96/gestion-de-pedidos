import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type UiIconName =
  | 'dashboard'
  | 'orders'
  | 'users'
  | 'kpi-orders'
  | 'kpi-revenue'
  | 'kpi-pending'
  | 'kpi-rate'
  | 'eye'
  | 'edit'
  | 'delete';

@Component({
  selector: 'app-ui-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      [attr.stroke-width]="strokeWidth"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      [class]="className"
      aria-hidden="true"
    >
      <ng-container [ngSwitch]="name">
        <ng-container *ngSwitchCase="'dashboard'">
          <rect x="3" y="3" width="8" height="8" rx="1.5"></rect>
          <rect x="13" y="3" width="8" height="5" rx="1.5"></rect>
          <rect x="13" y="10" width="8" height="11" rx="1.5"></rect>
          <rect x="3" y="13" width="8" height="8" rx="1.5"></rect>
        </ng-container>

        <ng-container *ngSwitchCase="'orders'">
          <path d="M8 4h8"></path>
          <path d="M8 8h8"></path>
          <path d="M8 12h5"></path>
          <rect x="4" y="3" width="16" height="18" rx="2"></rect>
        </ng-container>

        <ng-container *ngSwitchCase="'users'">
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path>
          <circle cx="9.5" cy="7" r="3"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a3 3 0 0 1 0 5.74"></path>
        </ng-container>

        <ng-container *ngSwitchCase="'kpi-orders'">
          <path d="M9 3h6"></path>
          <path d="M9 7h6"></path>
          <path d="M9 11h4"></path>
          <rect x="5" y="2" width="14" height="20" rx="2"></rect>
        </ng-container>

        <ng-container *ngSwitchCase="'kpi-revenue'">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v10"></path>
          <path d="M9.5 9.5c0-1.4 1.2-2.5 2.5-2.5s2.5 1.1 2.5 2.5-1.1 2-2.5 2-2.5.6-2.5 2 1.2 2.5 2.5 2.5 2.5-1.1 2.5-2.5"></path>
        </ng-container>

        <ng-container *ngSwitchCase="'kpi-pending'">
          <circle cx="12" cy="12" r="9"></circle>
          <path d="M12 7v5l3 2"></path>
        </ng-container>

        <ng-container *ngSwitchCase="'kpi-rate'">
          <path d="M4 19h16"></path>
          <path d="M7 16l3-4 3 2 4-6"></path>
          <circle cx="17" cy="8" r="1"></circle>
        </ng-container>

        <ng-container *ngSwitchCase="'eye'">
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"></path>
          <circle cx="12" cy="12" r="3"></circle>
        </ng-container>

        <ng-container *ngSwitchCase="'edit'">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L8 18l-4 1 1-4 11.5-11.5z"></path>
        </ng-container>

        <ng-container *ngSwitchCase="'delete'">
          <path d="M3 6h18"></path>
          <path d="M8 6V4h8v2"></path>
          <path d="M19 6l-1 14H6L5 6"></path>
          <path d="M10 11v6"></path>
          <path d="M14 11v6"></path>
        </ng-container>

        <ng-container *ngSwitchDefault>
          <circle cx="12" cy="12" r="8"></circle>
        </ng-container>
      </ng-container>
    </svg>
  `
})
export class UiIconComponent {
  @Input({ required: true }) name!: UiIconName;
  @Input() size = 16;
  @Input() strokeWidth = 1.9;
  @Input() className = '';
}