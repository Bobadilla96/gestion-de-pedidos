import { Order } from '../core/models/order.model';

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [
      { productName: 'Laptop Dell XPS 15', quantity: 2, unitPrice: 1200 },
      { productName: 'Monitor LG 27', quantity: 2, unitPrice: 350 }
    ],
    total: 3100,
    status: 'pendiente',
    createdAt: '2026-02-20T09:00:00.000Z',
    updatedAt: '2026-02-20T09:00:00.000Z',
    assignedTo: 2,
    notes: 'Entrega en oficina central'
  },
  {
    id: 'ORD-002',
    client: 'Tech Solutions',
    clientEmail: 'ventas@techsol.com',
    items: [
      { productName: 'Servidor HP ProLiant', quantity: 1, unitPrice: 3500 },
      { productName: 'Switch Cisco 48 puertos', quantity: 1, unitPrice: 890 }
    ],
    total: 4390,
    status: 'en_proceso',
    createdAt: '2026-02-21T10:15:00.000Z',
    updatedAt: '2026-02-23T12:30:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-003',
    client: 'Global Trade SRL',
    clientEmail: 'compras@globaltrade.com',
    items: [
      { productName: 'Notebook Lenovo ThinkPad', quantity: 3, unitPrice: 980 }
    ],
    total: 2940,
    status: 'entregado',
    createdAt: '2026-02-22T11:30:00.000Z',
    updatedAt: '2026-02-25T09:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-004',
    client: 'Distribuidora Norte',
    clientEmail: 'pedidos@distnorte.com',
    items: [
      { productName: 'Impresora Laser Brother', quantity: 4, unitPrice: 280 }
    ],
    total: 1120,
    status: 'cancelado',
    createdAt: '2026-02-23T08:45:00.000Z',
    updatedAt: '2026-02-24T15:40:00.000Z',
    assignedTo: 2,
    notes: 'Cliente cancelo por presupuesto'
  },
  {
    id: 'ORD-005',
    client: 'Servicios Integrados',
    clientEmail: 'admin@servint.com',
    items: [
      { productName: 'Access Point Ubiquiti', quantity: 10, unitPrice: 130 }
    ],
    total: 1300,
    status: 'pendiente',
    createdAt: '2026-02-24T14:20:00.000Z',
    updatedAt: '2026-02-24T14:20:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-006',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [
      { productName: 'Teclado mecanico', quantity: 20, unitPrice: 75 },
      { productName: 'Mouse ergonomico', quantity: 20, unitPrice: 42 }
    ],
    total: 2340,
    status: 'en_proceso',
    createdAt: '2026-02-25T09:10:00.000Z',
    updatedAt: '2026-02-26T11:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-007',
    client: 'Tech Solutions',
    clientEmail: 'ventas@techsol.com',
    items: [
      { productName: 'Rack 42U', quantity: 1, unitPrice: 1500 },
      { productName: 'Patch panel Cat6', quantity: 6, unitPrice: 85 }
    ],
    total: 2010,
    status: 'entregado',
    createdAt: '2026-02-26T16:00:00.000Z',
    updatedAt: '2026-03-01T13:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-008',
    client: 'Global Trade SRL',
    clientEmail: 'compras@globaltrade.com',
    items: [
      { productName: 'Telefono IP Yealink', quantity: 12, unitPrice: 145 }
    ],
    total: 1740,
    status: 'cancelado',
    createdAt: '2026-02-27T10:30:00.000Z',
    updatedAt: '2026-02-28T17:25:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-009',
    client: 'Distribuidora Norte',
    clientEmail: 'pedidos@distnorte.com',
    items: [
      { productName: 'UPS APC 1500VA', quantity: 5, unitPrice: 320 }
    ],
    total: 1600,
    status: 'pendiente',
    createdAt: '2026-02-28T11:10:00.000Z',
    updatedAt: '2026-02-28T11:10:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-010',
    client: 'Servicios Integrados',
    clientEmail: 'admin@servint.com',
    items: [
      { productName: 'Disco SSD 1TB', quantity: 15, unitPrice: 98 }
    ],
    total: 1470,
    status: 'en_proceso',
    createdAt: '2026-03-01T09:40:00.000Z',
    updatedAt: '2026-03-03T14:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-011',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [
      { productName: 'Licencias Office 365', quantity: 25, unitPrice: 65 }
    ],
    total: 1625,
    status: 'entregado',
    createdAt: '2026-03-02T12:00:00.000Z',
    updatedAt: '2026-03-05T12:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-012',
    client: 'Tech Solutions',
    clientEmail: 'ventas@techsol.com',
    items: [
      { productName: 'Camara IP Hikvision', quantity: 8, unitPrice: 210 }
    ],
    total: 1680,
    status: 'cancelado',
    createdAt: '2026-03-03T08:30:00.000Z',
    updatedAt: '2026-03-04T10:10:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-013',
    client: 'Global Trade SRL',
    clientEmail: 'compras@globaltrade.com',
    items: [
      { productName: 'Router Mikrotik', quantity: 7, unitPrice: 185 }
    ],
    total: 1295,
    status: 'pendiente',
    createdAt: '2026-03-04T15:00:00.000Z',
    updatedAt: '2026-03-04T15:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-014',
    client: 'Distribuidora Norte',
    clientEmail: 'pedidos@distnorte.com',
    items: [
      { productName: 'Cable UTP Cat6 caja', quantity: 3, unitPrice: 210 }
    ],
    total: 630,
    status: 'en_proceso',
    createdAt: '2026-03-05T10:00:00.000Z',
    updatedAt: '2026-03-06T09:25:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-015',
    client: 'Servicios Integrados',
    clientEmail: 'admin@servint.com',
    items: [
      { productName: 'Tablet Samsung A9', quantity: 6, unitPrice: 260 }
    ],
    total: 1560,
    status: 'entregado',
    createdAt: '2026-03-06T11:30:00.000Z',
    updatedAt: '2026-03-09T16:00:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-016',
    client: 'Empresa ABC',
    clientEmail: 'contacto@abc.com',
    items: [
      { productName: 'Base de monitor dual', quantity: 12, unitPrice: 58 }
    ],
    total: 696,
    status: 'cancelado',
    createdAt: '2026-03-07T14:10:00.000Z',
    updatedAt: '2026-03-08T10:45:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-017',
    client: 'Tech Solutions',
    clientEmail: 'ventas@techsol.com',
    items: [
      { productName: 'Servidor NAS Synology', quantity: 2, unitPrice: 1250 }
    ],
    total: 2500,
    status: 'pendiente',
    createdAt: '2026-03-08T13:40:00.000Z',
    updatedAt: '2026-03-08T13:40:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-018',
    client: 'Global Trade SRL',
    clientEmail: 'compras@globaltrade.com',
    items: [
      { productName: 'Monitor Samsung 24', quantity: 10, unitPrice: 205 }
    ],
    total: 2050,
    status: 'en_proceso',
    createdAt: '2026-03-09T09:00:00.000Z',
    updatedAt: '2026-03-10T09:20:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-019',
    client: 'Distribuidora Norte',
    clientEmail: 'pedidos@distnorte.com',
    items: [
      { productName: 'Kit teclado y mouse', quantity: 30, unitPrice: 39 }
    ],
    total: 1170,
    status: 'entregado',
    createdAt: '2026-03-10T10:25:00.000Z',
    updatedAt: '2026-03-13T17:10:00.000Z',
    assignedTo: 2
  },
  {
    id: 'ORD-020',
    client: 'Servicios Integrados',
    clientEmail: 'admin@servint.com',
    items: [
      { productName: 'Dock USB-C', quantity: 14, unitPrice: 88 }
    ],
    total: 1232,
    status: 'pendiente',
    createdAt: '2026-03-11T11:50:00.000Z',
    updatedAt: '2026-03-11T11:50:00.000Z',
    assignedTo: 2
  }
];
