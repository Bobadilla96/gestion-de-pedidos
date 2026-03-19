import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { UiFeedbackService } from '../services/ui-feedback.service';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const feedback = inject(UiFeedbackService);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          authService.logout();
          void router.navigate(['/login']);
          feedback.show('Tu sesion vencio. Volve a iniciar sesion.', 'warning', 3800);
          break;
        case 403:
          feedback.show('No tenes permisos para esta accion.', 'warning', 3600);
          break;
        case 404:
          feedback.show('Recurso no encontrado.', 'error', 3600);
          break;
        case 500:
          feedback.show('Error del servidor. Intenta de nuevo.', 'error', 4000);
          break;
        default:
          feedback.show('Ocurrio un error inesperado.', 'error', 3600);
      }

      console.error('HTTP error', error);
      return throwError(() => error);
    })
  );
};