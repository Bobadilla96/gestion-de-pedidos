export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export const MOCK_CLIENTS: Client[] = [
  { id: 1, name: 'Empresa ABC', email: 'contacto@abc.com', phone: '+54 11 1234-5678' },
  { id: 2, name: 'Tech Solutions', email: 'ventas@techsol.com', phone: '+54 11 8765-4321' },
  { id: 3, name: 'Global Trade SRL', email: 'compras@globaltrade.com', phone: '+54 11 5555-1234' },
  { id: 4, name: 'Distribuidora Norte', email: 'pedidos@distnorte.com', phone: '+54 11 9999-8888' },
  { id: 5, name: 'Servicios Integrados', email: 'admin@servint.com', phone: '+54 11 7777-6666' }
];
