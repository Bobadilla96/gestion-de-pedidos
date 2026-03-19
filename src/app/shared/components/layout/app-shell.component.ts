import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, shareReplay, startWith } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { UserRole } from '../../../core/models/user.model';
import { AppState } from '../../../store/app.state';
import { loadOrders } from '../../../store/orders/orders.actions';
import { selectPendingCount } from '../../../store/orders/orders.selectors';
import { ToastTone, UiFeedbackService } from '../../../core/services/ui-feedback.service';
import { UiIconComponent, UiIconName } from '../ui-icon/ui-icon.component';

interface NavItem {
  label: string;
  route: string;
  icon: UiIconName;
  roles: UserRole[];
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, UiIconComponent],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss'
})
export class AppShellComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly store = inject<Store<AppState>>(Store);
  private readonly uiFeedback = inject(UiFeedbackService);
  private readonly sidebarStorageKey = 'gp_orders_sidebar_collapsed';

  readonly pendingCount$ = this.store.select(selectPendingCount);
  readonly user$ = this.authService.currentUser$;
  readonly toasts = this.uiFeedback.toasts;

  readonly isHandset$ = this.breakpointObserver.observe('(max-width: 960px)').pipe(
    map((state) => state.matches),
    shareReplay({ refCount: true, bufferSize: 1 })
  );

  readonly isHandset = toSignal(this.isHandset$, { initialValue: false });
  readonly sidebarCollapsed = signal(this.readSidebarState());
  readonly mobileSidebarOpen = signal(false);

  readonly currentSection$ = this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
    startWith(new NavigationEnd(0, this.router.url, this.router.url)),
    map((event) => this.resolveCurrentSection(event.urlAfterRedirects)),
    shareReplay({ refCount: true, bufferSize: 1 })
  );

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard', roles: ['admin', 'vendedor'] },
    { label: 'Pedidos', route: '/pedidos', icon: 'orders', roles: ['admin', 'vendedor'] },
    { label: 'Usuarios', route: '/admin/usuarios', icon: 'users', roles: ['admin'] }
  ];

  ngOnInit(): void {
    this.store.dispatch(loadOrders());
  }

  hasAccess(item: NavItem, role: UserRole | undefined): boolean {
    return role ? item.roles.includes(role) : false;
  }

  isSidebarCompact(): boolean {
    return this.sidebarCollapsed() && !this.isHandset();
  }

  toggleSidebar(): void {
    if (this.isHandset()) {
      this.mobileSidebarOpen.set(!this.mobileSidebarOpen());
      return;
    }

    const nextValue = !this.sidebarCollapsed();
    this.sidebarCollapsed.set(nextValue);
    localStorage.setItem(this.sidebarStorageKey, String(nextValue));
  }

  closeMobileSidebar(): void {
    if (this.isHandset()) {
      this.mobileSidebarOpen.set(false);
    }
  }

  getUserInitials(fullName: string): string {
    return fullName
      .split(' ')
      .filter((token) => token.trim().length > 0)
      .slice(0, 2)
      .map((token) => token[0]?.toUpperCase() ?? '')
      .join('');
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }

  dismissToast(id: number): void {
    this.uiFeedback.dismiss(id);
  }

  toastToneClass(tone: ToastTone): string {
    switch (tone) {
      case 'success':
        return 'border-emerald-200 bg-emerald-50 text-emerald-700';
      case 'warning':
        return 'border-amber-200 bg-amber-50 text-amber-700';
      case 'error':
        return 'border-rose-200 bg-rose-50 text-rose-700';
      default:
        return 'border-slate-200 bg-white text-slate-700';
    }
  }

  private readSidebarState(): boolean {
    try {
      return localStorage.getItem(this.sidebarStorageKey) === 'true';
    } catch {
      return false;
    }
  }

  private resolveCurrentSection(url: string): string {
    if (url.startsWith('/dashboard')) {
      return 'Dashboard';
    }

    if (url.startsWith('/pedidos')) {
      return 'Gestion de Pedidos';
    }

    if (url.startsWith('/admin/usuarios')) {
      return 'Administracion de usuarios';
    }

    return 'Panel principal';
  }
}
