import { HttpInterceptorFn } from '@angular/common/http';
import { delay } from 'rxjs';
import { canHandleOrders, handleOrdersRequest } from '../orders/orders.api';
import { httpError } from '../shared/http-mock.utils';

const API_DELAY_MS = 300;

export const fakeBackendInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith('/api/')) {
    return next(request).pipe(delay(API_DELAY_MS));
  }

  if (canHandleOrders(request)) {
    if (shouldFailRandomly()) {
      return httpError(500, 'Error simulado del servidor').pipe(delay(API_DELAY_MS));
    }

    return handleOrdersRequest(request).pipe(delay(API_DELAY_MS));
  }

  return next(request).pipe(delay(API_DELAY_MS));
};

function shouldFailRandomly(): boolean {
  return Math.floor(Math.random() * 20) === 0;
}