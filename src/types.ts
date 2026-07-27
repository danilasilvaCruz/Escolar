export type Screen =
  | 'inicio'
  | 'producao'
  | 'editar_produto'
  | 'clientes'
  | 'pedidos'
  | 'detalhes_pedido'
  | 'separacao'
  | 'entregas'
  | 'configuracoes';

export type DesignAlternative = 'A' | 'B' | 'C';

export interface Product {
  id: string;
  name: string;
  unit: 'unidade' | 'maço' | 'quilo' | 'dúzia' | 'caixa' | 'outro';
  price: number;
  availableQty: number;
  image: string;
  videoUrl?: string;
  note?: string;
  available: boolean;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  address: string;
  refPoint?: string;
  receivesWeeklyList: boolean;
}

export interface OrderItem {
  productId: string;
  productName: string;
  qty: number;
  price: number;
  unit: string;
}

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  items: OrderItem[];
  totalValue: number;
  status: 'pago' | 'aguardando' | 'entregue' | 'cancelado';
  time: string;
  date: string;
  paymentProofUrl?: string;
  separated: boolean;
  address: string;
  refPoint?: string;
}

export interface AppSettings {
  broadcastTime: string;
  orderDeadline: string;
  pixKey: string;
  routeStartAddress: string;
  defaultMessage: string;
  paymentTimeout: string;
  supportPhone: string;
}
