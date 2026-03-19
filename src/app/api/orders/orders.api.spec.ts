import { HttpRequest, HttpResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Order } from '../../core/models/order.model';
import { canHandleOrders, handleOrdersRequest } from './orders.api';
import { resetOrdersRepository } from './orders.repository';

const SEED_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [{ productName: 'Laptop', quantity: 2, unitPrice: 1200 }],
    total: 2400,
    status: 'pendiente',
    createdAt: '2026-03-10T08:00:00.000Z',
    updatedAt: '2026-03-10T08:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-002',
    client: 'Tech Solutions',
    clientEmail: 'ventas@techsol.com',
    items: [{ productName: 'Switch', quantity: 1, unitPrice: 390 }],
    total: 390,
    status: 'en_proceso',
    createdAt: '2026-03-11T09:00:00.000Z',
    updatedAt: '2026-03-11T09:00:00.000Z',
    assignedTo: 2
  }
];

describe('orders.api', () => {
  beforeEach(() => {
    resetOrdersRepository(SEED_ORDERS);
  });

  it('should identify handled routes', () => {
    const reqHandled = new HttpRequest('GET', '/api/orders');
    const reqNotHandled = new HttpRequest('GET', '/api/users');

    expect(canHandleOrders(reqHandled)).toBe(true);
    expect(canHandleOrders(reqNotHandled)).toBe(false);
  });

  it('should list orders with GET /api/orders', async () => {
    const req = new HttpRequest('GET', '/api/orders');
    const event = await firstValueFrom(handleOrdersRequest(req));
    const response = event as HttpResponse<Order[]>;

    expect(response.status).toBe(200);
    expect(response.body?.length).toBe(2);
    expect(response.body?.[0].id).toBe('ORD-001');
  });

  it('should create a new order with generated id', async () => {
    const req = new HttpRequest('POST', '/api/orders', {
      client: 'Nuevo Cliente',
      clientEmail: 'nuevo@cliente.com',
      items: [{ productName: 'Mouse', quantity: 3, unitPrice: 20 }],
      assignedTo: 2
    });

    const createdEvent = await firstValueFrom(handleOrdersRequest(req));
    const createdResponse = createdEvent as HttpResponse<Order>;

    expect(createdResponse.status).toBe(201);
    expect(createdResponse.body?.id).toBe('ORD-003');
    expect(createdResponse.body?.total).toBe(60);

    const listEvent = await firstValueFrom(handleOrdersRequest(new HttpRequest('GET', '/api/orders')));
    const listResponse = listEvent as HttpResponse<Order[]>;

    expect(listResponse.body?.[0].client).toBe('Nuevo Cliente');
    expect(listResponse.body?.length).toBe(3);
  });

  it('should return 404 when updating unknown order', async () => {
    const req = new HttpRequest('PUT', '/api/orders/ORD-999', { status: 'cancelado' });

    await expect(firstValueFrom(handleOrdersRequest(req))).rejects.toMatchObject({ status: 404 });
  });

  it('should delete existing order and keep repository consistent', async () => {
    const deleteReq = new HttpRequest('DELETE', '/api/orders/ORD-001');
    const deleteEvent = await firstValueFrom(handleOrdersRequest(deleteReq));
    const deleteResponse = deleteEvent as HttpResponse<{ id: string }>;

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body?.id).toBe('ORD-001');

    const listEvent = await firstValueFrom(handleOrdersRequest(new HttpRequest('GET', '/api/orders')));
    const listResponse = listEvent as HttpResponse<Order[]>;

    expect(listResponse.body?.map((order) => order.id)).toEqual(['ORD-002']);
  });
});