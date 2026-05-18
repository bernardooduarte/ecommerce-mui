import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import type { SvgIconComponent } from '@mui/icons-material';

export type OrderStatus = 'Pago' | 'Pendente' | 'Enviado' | 'Cancelado';

export type Order = {
  id: string;
  customer: string;
  product: string;
  total: string;
  status: OrderStatus;
  date: string;
};

export type Kpi = {
  title: string;
  value: string;
  description: string;
  icon: SvgIconComponent;
};

export type CustomerStatus = 'Ativo' | 'Inativo' | 'VIP';

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  status: CustomerStatus;
  orders: number;
  totalSpent: string;
  lastOrder: string;
  segment: string;
  notes: string;
};

export const kpis: Kpi[] = [
  {
    title: 'Vendas',
    value: 'R$ 24.500',
    description: '+12% este mês',
    icon: AttachMoneyIcon,
  },
  {
    title: 'Pedidos',
    value: '128',
    description: '+8 novos hoje',
    icon: ShoppingCartIcon,
  },
  {
    title: 'Clientes',
    value: '842',
    description: '+32 este mês',
    icon: PeopleIcon,
  },
  {
    title: 'Faturamento',
    value: 'R$ 86.200',
    description: '+18% anual',
    icon: TrendingUpIcon,
  },
  {
    title: 'Produtos',
    value: '356',
    description: '24 em destaque',
    icon: InventoryIcon,
  },
];

export const orders: Order[] = [
  {
    id: '#1001',
    customer: 'Ana Souza',
    product: 'Notebook Gamer',
    total: 'R$ 4.500',
    status: 'Pago',
    date: '14/05/2026',
  },
  {
    id: '#1002',
    customer: 'Carlos Lima',
    product: 'Mouse Wireless',
    total: 'R$ 180',
    status: 'Pendente',
    date: '14/05/2026',
  },
  {
    id: '#1003',
    customer: 'Marina Costa',
    product: 'Monitor 27"',
    total: 'R$ 1.299',
    status: 'Enviado',
    date: '13/05/2026',
  },
  {
    id: '#1004',
    customer: 'João Pedro',
    product: 'Teclado Mecânico',
    total: 'R$ 350',
    status: 'Cancelado',
    date: '12/05/2026',
  },
  {
    id: '#1005',
    customer: 'Bianca Alves',
    product: 'Cadeira Office',
    total: 'R$ 920',
    status: 'Pago',
    date: '11/05/2026',
  },
  {
    id: '#1006',
    customer: 'Rafael Martins',
    product: 'Headset Bluetooth',
    total: 'R$ 410',
    status: 'Pendente',
    date: '10/05/2026',
  },
];

export const customers: Customer[] = [
  {
    id: 'cus-001',
    name: 'Ana Souza',
    email: 'ana@email.com',
    phone: '(11) 99999-1111',
    city: 'São Paulo',
    status: 'VIP',
    orders: 12,
    totalSpent: 'R$ 8.400',
    lastOrder: '#1001',
    segment: 'Alta recorrência',
    notes: 'Prefere produtos premium e compra com frequência mensal.',
  },
  {
    id: 'cus-002',
    name: 'Carlos Lima',
    email: 'carlos@email.com',
    phone: '(31) 98888-2222',
    city: 'Belo Horizonte',
    status: 'Inativo',
    orders: 4,
    totalSpent: 'R$ 1.250',
    lastOrder: '#1002',
    segment: 'Reativação',
    notes: 'Cliente com pedido pendente e bom histórico de tickets médios.',
  },
  {
    id: 'cus-003',
    name: 'Marina Costa',
    email: 'marina@email.com',
    phone: '(21) 97777-3333',
    city: 'Rio de Janeiro',
    status: 'Ativo',
    orders: 9,
    totalSpent: 'R$ 5.780',
    lastOrder: '#1003',
    segment: 'Tecnologia',
    notes: 'Costuma comprar periféricos e monitores para home office.',
  },
  {
    id: 'cus-004',
    name: 'João Pedro',
    email: 'joao@email.com',
    phone: '(41) 96666-4444',
    city: 'Curitiba',
    status: 'Ativo',
    orders: 6,
    totalSpent: 'R$ 2.940',
    lastOrder: '#1004',
    segment: 'Suporte',
    notes: 'Teve um cancelamento recente, acompanhar satisfação.',
  },
];
