import { User } from '../core/models/user.model';

export const MOCK_USERS: User[] = [
  {
    id: 1,
    email: 'admin@demo.com',
    password: 'admin123',
    name: 'Ana Garcia',
    role: 'admin'
  },
  {
    id: 2,
    email: 'vendedor@demo.com',
    password: 'vendedor123',
    name: 'Carlos Lopez',
    role: 'vendedor'
  }
];
