import { Routes } from '@angular/router';
import { authChildGuard, authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent),
    title: 'Login | Gestion de Pedidos'
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./features/unauthorized/unauthorized.component').then((m) => m.UnauthorizedComponent),
    title: 'Sin permisos | Gestion de Pedidos'
  },
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    loadComponent: () => import('./shared/components/layout/app-shell.component').then((m) => m.AppShellComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
        title: 'Dashboard | Gestion de Pedidos'
      },
      {
        path: 'pedidos',
        loadComponent: () => import('./features/orders/order-list/order-list.component').then((m) => m.OrderListComponent),
        title: 'Pedidos | Gestion de Pedidos'
      },
      {
        path: 'pedidos/nuevo',
        loadComponent: () => import('./features/orders/order-form/order-form.component').then((m) => m.OrderFormComponent),
        title: 'Nuevo pedido | Gestion de Pedidos'
      },
      {
        path: 'pedidos/:id',
        loadComponent: () =>
          import('./features/orders/order-detail/order-detail.component').then((m) => m.OrderDetailComponent),
        title: 'Detalle pedido | Gestion de Pedidos'
      },
      {
        path: 'pedidos/:id/editar',
        loadComponent: () => import('./features/orders/order-form/order-form.component').then((m) => m.OrderFormComponent),
        title: 'Editar pedido | Gestion de Pedidos'
      },
      {
        path: 'admin/usuarios',
        data: { roles: ['admin'] },
        loadComponent: () => import('./features/admin/users/users.component').then((m) => m.UsersComponent),
        title: 'Usuarios | Gestion de Pedidos'
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
