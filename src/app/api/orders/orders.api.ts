import { HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../../core/models/order.model';
import { httpError, httpOk } from '../shared/http-mock.utils';
import { createOrder, listOrders, removeOrder, updateOrder } from './orders.repository';

const ORDERS_URL = '/api/orders';

export function canHandleOrders(request: HttpRequest<unknown>): boolean {
  return request.url === ORDERS_URL || request.url.startsWith(`${ORDERS_URL}/`);
}

export function handleOrdersRequest(request: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
  if (request.method === 'GET' && request.url === ORDERS_URL) {
    return httpOk(listOrders());
  }

  if (request.method === 'POST' && request.url === ORDERS_URL) {
    const payload = (request.body ?? {}) as Partial<Order>;
    return httpOk(createOrder(payload), 201);
  }

  if (request.method === 'PUT') {
    const orderId = parseOrderId(request.url);
    if (!orderId) {
      return httpError(400, 'ID de pedido invalido');
    }

    const payload = (request.body ?? {}) as Partial<Order>;
    const updated = updateOrder(orderId, payload);
    return updated ? httpOk(updated) : httpError(404, 'Pedido no encontrado');
  }

  if (request.method === 'DELETE') {
    const orderId = parseOrderId(request.url);
    if (!orderId) {
      return httpError(400, 'ID de pedido invalido');
    }

    const deleted = removeOrder(orderId);
    return deleted ? httpOk({ id: orderId }) : httpError(404, 'Pedido no encontrado');
  }

  return httpError(405, 'Metodo no soportado en /api/orders');
}

function parseOrderId(url: string): string | null {
  const match = url.match(/^\/api\/orders\/([^/?#]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}