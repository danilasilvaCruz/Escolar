import React, { useState, useEffect } from 'react';
import {
  Home,
  ShoppingBag,
  Users,
  CheckSquare,
  Truck,
  Settings,
  Plus,
  Edit,
  Trash2,
  Check,
  ChevronRight,
  Phone,
  MapPin,
  FileText,
  Search,
  CheckCircle,
  AlertTriangle,
  X,
  HelpCircle,
  Star,
  RefreshCw,
  Share2,
  Navigation,
  Info,
  Calendar,
  DollarSign,
  Video,
  ChevronLeft
} from 'lucide-react';
import { Screen, Product, Client, Order, AppSettings, DesignAlternative } from './types';

// Imagens de hortaliças bonitas do Unsplash para visual rico e de alta fidelidade
const IMAGES = {
  alface: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&q=80&w=300',
  coentro: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&q=80&w=300',
  tomate: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=300',
  cenoura: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=300',
  couve: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=300',
  rucula: 'https://images.unsplash.com/photo-1606757389105-64e824c110b1?auto=format&fit=crop&q=80&w=300',
};

// Dados de exemplo iniciais (semana anterior)
const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Alface Crespa', unit: 'unidade', price: 4.00, availableQty: 20, image: IMAGES.alface, available: true, note: 'Folhas bem fresquinhas' },
  { id: '2', name: 'Coentro', unit: 'maço', price: 3.00, availableQty: 15, image: IMAGES.coentro, available: true, note: 'Colhido hoje de manhã' },
  { id: '3', name: 'Tomate Cereja', unit: 'quilo', price: 8.00, availableQty: 30, image: IMAGES.tomate, available: true, note: 'Super doces' },
  { id: '4', name: 'Cenoura Orgânica', unit: 'quilo', price: 6.00, availableQty: 12, image: IMAGES.cenoura, available: true, note: 'Sem agrotóxicos' },
];

const INITIAL_CLIENTS: Client[] = [
  { id: '101', name: 'Maria das Dores', phone: '(75) 99999-1111', address: 'Rua das Flores, 25', refPoint: 'Ao lado da Padaria Central', receivesWeeklyList: true },
  { id: '102', name: 'João Batista', phone: '(75) 98888-2222', address: 'Rua do Campo, 10', refPoint: 'De frente ao Campo de Futebol', receivesWeeklyList: true },
  { id: '103', name: 'Ana Souza', phone: '(75) 97777-3333', address: 'Rua das Begônias, 80', refPoint: 'Próximo à Igreja Matriz', receivesWeeklyList: true },
  { id: '104', name: 'Dona Geralda', phone: '(75) 96666-4444', address: 'Av. Brasil, 450', refPoint: 'Portão verde grande', receivesWeeklyList: false },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: '201',
    clientId: '101',
    clientName: 'Maria das Dores',
    items: [
      { productId: '1', productName: 'Alface Crespa', qty: 2, price: 4.00, unit: 'unidade' },
      { productId: '2', productName: 'Coentro', qty: 1, price: 3.00, unit: 'maço' },
      { productId: '3', productName: 'Tomate Cereja', qty: 2, price: 8.00, unit: 'quilo' }
    ],
    totalValue: 27.00,
    status: 'pago',
    time: '14:23',
    date: 'Sexta-feira',
    paymentProofUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=300',
    separated: true,
    address: 'Rua das Flores, 25',
    refPoint: 'Ao lado da Padaria Central'
  },
  {
    id: '202',
    clientId: '102',
    clientName: 'João Batista',
    items: [
      { productId: '1', productName: 'Alface Crespa', qty: 3, price: 4.00, unit: 'unidade' },
      { productId: '3', productName: 'Tomate Cereja', qty: 3, price: 8.00, unit: 'quilo' },
      { productId: '4', productName: 'Cenoura Orgânica', qty: 1, price: 6.00, unit: 'quilo' }
    ],
    totalValue: 42.00,
    status: 'aguardando',
    time: '15:10',
    date: 'Sexta-feira',
    separated: false,
    address: 'Rua do Campo, 10',
    refPoint: 'De frente ao Campo de Futebol'
  },
  {
    id: '203',
    clientId: '103',
    clientName: 'Ana Souza',
    items: [
      { productId: '2', productName: 'Coentro', qty: 2, price: 3.00, unit: 'maço' },
      { productId: '4', productName: 'Cenoura Orgânica', qty: 2, price: 6.00, unit: 'quilo' }
    ],
    totalValue: 18.00,
    status: 'pago',
    time: '16:05',
    date: 'Sexta-feira',
    paymentProofUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=300',
    separated: false,
    address: 'Rua das Begônias, 80',
    refPoint: 'Próximo à Igreja Matriz'
  }
];

const DEFAULT_SETTINGS: AppSettings = {
  broadcastTime: 'Sexta-feira às 07:00',
  orderDeadline: 'Sexta-feira às 18:00',
  pixKey: '75999991111 (Celular - Banco do Brasil)',
  routeStartAddress: 'Sítio Recanto Verde, Km 4',
  defaultMessage: '*Olá, querido cliente!* Segue a nossa lista fresquinha da Horta da Dona Lurdes para esta semana:',
  paymentTimeout: 'Até sábado às 08:00',
  supportPhone: '(75) 99999-0000',
};

export default function App() {
  // Controle de design ativo
  const [activeDesign, setActiveDesign] = useState<DesignAlternative>('B');
  const [showConfigPanel, setShowConfigPanel] = useState<boolean>(true);

  // Estados principais da aplicação
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Navegação
  const [screen, setScreen] = useState<Screen>('inicio');

  // Controle de edição/criação de produto
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Controle de busca e filtros
  const [clientSearch, setClientSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState<'todos' | 'pago' | 'aguardando' | 'entregue'>('todos');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Controle de separação (visualização: 'produto' ou 'cliente')
  const [separationView, setSeparationView] = useState<'produto' | 'cliente'>('produto');

  // Estado para diálogo de confirmação de publicação
  const [showPublishConfirm, setShowPublishConfirm] = useState(false);
  const [showProofModal, setShowProofModal] = useState<string | null>(null);

  // Alerta simples para automação bem-sucedida
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Automação: Repetir semana anterior
  const handleRepeatLastWeek = () => {
    setProducts(INITIAL_PRODUCTS.map(p => ({
      ...p,
      price: p.price, // preserva preço anterior
      availableQty: p.availableQty, // preserva quant. anterior
      available: true
    })));
    showToast('Produtos da semana passada repetidos com sucesso!');
  };

  // Automação: Publicar no WhatsApp
  const handleConfirmPublish = () => {
    setShowPublishConfirm(false);
    showToast('Lista publicada no WhatsApp para todos os clientes ativos!');
  };

  // Organização dos pedidos pagos na rota
  const paidAndActiveOrders = orders.filter(o => o.status === 'pago');

  // Obter ação principal recomendada baseada no estado atual
  const getRecommendedAction = () => {
    const hasProducts = products.some(p => p.available && p.availableQty > 0);
    const hasUnpublished = true; // Simulado para fluxo
    const pendingPayments = orders.filter(o => o.status === 'aguardando').length;
    const pendingDeliveries = orders.filter(o => o.status === 'pago' && !o.separated).length;

    if (!hasProducts) {
      return {
        text: 'Cadastrar Produção',
        desc: 'Inicie o cadastro dos produtos colhidos hoje.',
        action: () => setScreen('producao'),
      };
    }
    if (orders.length === 0) {
      return {
        text: 'Publicar Produção',
        desc: 'Sua lista está pronta. Envie para os clientes no WhatsApp!',
        action: () => {
          setScreen('producao');
          setShowPublishConfirm(true);
        },
      };
    }
    if (pendingPayments > 0) {
      return {
        text: 'Ver Pedidos',
        desc: `Existem ${pendingPayments} pedidos aguardando pagamento Pix.`,
        action: () => setScreen('pedidos'),
      };
    }
    return {
      text: 'Preparar Entregas',
      desc: 'Organize os pedidos e trace a rota de entregas para sábado.',
      action: () => setScreen('separacao'),
    };
  };

  const recommendedAction = getRecommendedAction();

  // Soma de vendas simulada
  const totalSold = orders
    .filter(o => o.status === 'pago' || o.status === 'entregue')
    .reduce((sum, o) => sum + o.totalValue, 0);

  // Paleta de cores dinâmica baseada no design selecionado
  const getDesignClasses = () => {
    switch (activeDesign) {
      case 'A': // Máxima simplicidade (Texto gigante, botões massivos, cores suaves e puras)
        return {
          bg: 'bg-[#FAF9F5]', // Bege claro/creme acolhedor
          card: 'bg-white border-2 border-green-200 rounded-3xl p-6 shadow-md hover:border-green-400 transition-all',
          title: 'text-3xl font-extrabold text-green-900 tracking-tight leading-tight',
          subtitle: 'text-lg text-green-800 font-medium',
          bodyText: 'text-lg text-slate-800 font-medium',
          smallText: 'text-sm text-slate-600 font-semibold',
          btnPrimary: 'w-full py-5 px-6 bg-green-700 hover:bg-green-800 text-white font-black rounded-3xl text-xl flex items-center justify-center gap-3 shadow-lg transform active:scale-95 transition-all min-h-[64px]',
          btnSecondary: 'w-full py-5 px-6 bg-white border-3 border-green-700 hover:bg-green-50 text-green-800 font-extrabold rounded-3xl text-lg flex items-center justify-center gap-3 transform active:scale-95 transition-all min-h-[64px]',
          btnSuccess: 'w-full py-5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-3xl text-lg flex items-center justify-center gap-3 shadow-md min-h-[64px]',
          badgePago: 'bg-emerald-100 text-emerald-800 text-md font-extrabold px-4 py-2 rounded-full border border-emerald-400',
          badgeAguardando: 'bg-amber-100 text-amber-800 text-md font-extrabold px-4 py-2 rounded-full border border-amber-400',
          badgeEntregue: 'bg-blue-100 text-blue-800 text-md font-extrabold px-4 py-2 rounded-full border border-blue-400',
          badgeCancelado: 'bg-red-100 text-red-800 text-md font-extrabold px-4 py-2 rounded-full border border-red-400',
          input: 'w-full p-5 bg-white border-3 border-green-200 rounded-2xl text-lg font-bold text-slate-800 focus:border-green-600 outline-none',
          navItemActive: 'text-green-800 font-black flex flex-col items-center gap-1.5 py-1 text-base',
          navItemInactive: 'text-slate-500 font-bold flex flex-col items-center gap-1.5 py-1 text-sm',
          footerNav: 'bg-white border-t-3 border-green-100 px-3 py-3 flex justify-around items-center',
          header: 'bg-green-700 text-white p-6 rounded-b-3xl shadow-md'
        };
      case 'C': // Próximo ao WhatsApp (Verde escuro do WhatsApp, cartões como conversas de chat)
        return {
          bg: 'bg-[#ECE5DD]', // Bege clássico de fundo de conversa do WhatsApp
          card: 'bg-white rounded-xl p-4 shadow-sm border border-slate-200 relative overflow-hidden',
          title: 'text-2xl font-bold text-[#075E54]', // Verde escuro do WhatsApp
          subtitle: 'text-sm text-slate-600',
          bodyText: 'text-sm text-slate-800',
          smallText: 'text-xs text-slate-500',
          btnPrimary: 'w-full py-4 px-5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full text-md flex items-center justify-center gap-2 shadow-md transform active:scale-95 transition-all min-h-[48px]',
          btnSecondary: 'w-full py-4 px-5 bg-white border-2 border-[#128C7E] hover:bg-slate-50 text-[#128C7E] font-bold rounded-full text-md flex items-center justify-center gap-2 transform active:scale-95 transition-all min-h-[48px]',
          btnSuccess: 'w-full py-4 px-5 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold rounded-full text-md flex items-center justify-center gap-2 shadow-md min-h-[48px]',
          badgePago: 'bg-[#E1F3D8] text-[#25D366] text-xs font-bold px-2.5 py-1 rounded-md border border-[#25D366]',
          badgeAguardando: 'bg-[#FFF3CD] text-[#856404] text-xs font-bold px-2.5 py-1 rounded-md border border-[#FFEEBA]',
          badgeEntregue: 'bg-[#D1ECF1] text-[#0C5460] text-xs font-bold px-2.5 py-1 rounded-md border border-[#BEE5EB]',
          badgeCancelado: 'bg-[#F8D7DA] text-[#721C24] text-xs font-bold px-2.5 py-1 rounded-md border border-[#F5C6CB]',
          input: 'w-full p-4 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 focus:border-[#128C7E] outline-none',
          navItemActive: 'text-[#075E54] font-bold flex flex-col items-center gap-1 py-1 text-xs',
          navItemInactive: 'text-slate-500 font-medium flex flex-col items-center gap-1 py-1 text-xs',
          footerNav: 'bg-[#F0F2F5] border-t border-slate-300 px-2 py-2 flex justify-around items-center',
          header: 'bg-[#075E54] text-white p-4 shadow-md'
        };
      case 'B': // Simples e moderno (Equilíbrio profissional, cartões com bordas suaves, cantos arredondados, verde folha moderno)
      default:
        return {
          bg: 'bg-[#F7F9F6]', // Fundo sutil verde/bege claríssimo
          card: 'bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all',
          title: 'text-2xl font-bold text-slate-800',
          subtitle: 'text-sm text-slate-500',
          bodyText: 'text-sm text-slate-700',
          smallText: 'text-xs text-slate-400',
          btnPrimary: 'w-full py-3.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transform active:scale-95 transition-all min-h-[46px]',
          btnSecondary: 'w-full py-3.5 px-5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-sm flex items-center justify-center gap-2 transform active:scale-95 transition-all min-h-[46px]',
          btnSuccess: 'w-full py-3.5 px-5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm min-h-[46px]',
          badgePago: 'bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full',
          badgeAguardando: 'bg-orange-50 text-orange-700 text-xs font-bold px-3 py-1 rounded-full',
          badgeEntregue: 'bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full',
          badgeCancelado: 'bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full',
          input: 'w-full p-3.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:border-emerald-500 outline-none focus:ring-1 focus:ring-emerald-500',
          navItemActive: 'text-emerald-700 font-bold flex flex-col items-center gap-1 py-1 text-xs',
          navItemInactive: 'text-slate-400 font-medium flex flex-col items-center gap-1 py-1 text-xs',
          footerNav: 'bg-white border-t border-slate-100 px-4 py-2 flex justify-around items-center',
          header: 'bg-white border-b border-slate-100 p-4'
        };
    }
  };

  const style = getDesignClasses();

  return (
    <div className="min-h-screen bg-slate-900 py-6 px-4 flex flex-col items-center font-sans">

      {/* PAINEL DE CONTROLE DAS PROPOSTAS VISUAIS - Sempre visível no topo da página do protótipo */}
      {showConfigPanel && (
        <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl mb-6 border border-emerald-100">
          <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Star className="text-amber-500 fill-amber-500" size={20} />
              Seletor de Design (Alternativas)
            </h2>
            <button
              onClick={() => setShowConfigPanel(false)}
              className="p-1 hover:bg-slate-100 rounded-full text-slate-400"
              title="Fechar seletor"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-xs text-slate-500 mb-4">
            Escolha uma das 3 propostas abaixo criadas para Dona Lurdes. O protótipo se adaptará instantaneamente ao estilo visual selecionado.
          </p>

          <div className="grid grid-cols-3 gap-2 mb-4">
            <button
              onClick={() => setActiveDesign('A')}
              className={`p-3 rounded-xl border text-center transition-all ${activeDesign === 'A' ? 'border-green-600 bg-green-50 text-green-800 font-bold shadow-sm' : 'border-slate-200 hover:border-slate-300 text-slate-600'}`}
            >
              <span className="block text-xs font-semibold">Design A</span>
              <span className="text-[10px] block opacity-85">Simplicidade Máxima</span>
            </button>
            <button
              onClick={() => setActiveDesign('B')}
              className={`p-3 rounded-xl border text-center transition-all ${activeDesign === 'B' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-sm' : 'border-slate-200 hover:border-slate-300 text-slate-600'}`}
            >
              <span className="block text-xs font-semibold">Design B</span>
              <span className="text-[10px] block opacity-85">Simples & Moderno</span>
            </button>
            <button
              onClick={() => setActiveDesign('C')}
              className={`p-3 rounded-xl border text-center transition-all ${activeDesign === 'C' ? 'border-[#075E54] bg-emerald-100/50 text-[#075E54] font-bold shadow-sm' : 'border-slate-200 hover:border-slate-300 text-slate-600'}`}
            >
              <span className="block text-xs font-semibold">Design C</span>
              <span className="text-[10px] block opacity-85">Estilo WhatsApp</span>
            </button>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 mb-4">
            <h4 className="text-xs font-bold text-slate-700 mb-1">Destaques do Estilo Ativo:</h4>
            {activeDesign === 'A' && (
              <ul className="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
                <li>Botões enormes com 64px de altura mínima (toque fácil)</li>
                <li>Fontes muito grandes com ótimo contraste para idosos</li>
                <li>Mínimo de termos e elementos decorativos dispersivos</li>
              </ul>
            )}
            {activeDesign === 'B' && (
              <ul className="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
                <li>Visual moderno com cantos bem arredondados (2xl)</li>
                <li>Equilíbrio e sofisticação profissional com fotos maiores</li>
                <li>Design de nível de produção com bom aproveitamento de tela</li>
              </ul>
            )}
            {activeDesign === 'C' && (
              <ul className="text-[11px] text-slate-600 space-y-1 list-disc list-inside">
                <li>Identidade visual do WhatsApp para transferência instantânea de aprendizado</li>
                <li>Botões verdes flutuantes familiares para quem já usa o WhatsApp diariamente</li>
                <li>Linguagem direta e formato amigável de conversas</li>
              </ul>
            )}
          </div>

          {/* TABELA COMPARATIVA OBRIGATÓRIA */}
          <div className="border-t border-slate-100 pt-4 mt-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Tabela de Avaliação Comparativa</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] text-left text-slate-600 border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700">
                    <th className="p-1.5 border border-slate-200">Critério de Avaliação</th>
                    <th className="p-1.5 border border-slate-200 text-center font-bold text-green-700">A</th>
                    <th className="p-1.5 border border-slate-200 text-center font-bold text-emerald-700">B</th>
                    <th className="p-1.5 border border-slate-200 text-center font-bold text-teal-700">C</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">1. Facilidade para pessoa idosa (Sem tech)</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">2. Quantidade mínima de cliques</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">3. Clareza nas ações recomendadas</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">4. Tamanho dos textos e botões</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">5. Prevenção de erros acidentais</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">6. Facilidade para cadastrar a produção</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">7. Facilidade para acompanhar pagamentos</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">8. Facilidade para realizar entregas / rota</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">9. Manutenção / Reutilização de dados</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr>
                    <td className="p-1.5 border border-slate-200 font-medium">10. Possibilidade de expansão futura</td>
                    <td className="p-1.5 border border-slate-200 text-center">3</td>
                    <td className="p-1.5 border border-slate-200 text-center font-bold">5</td>
                    <td className="p-1.5 border border-slate-200 text-center">4</td>
                  </tr>
                  <tr className="bg-emerald-50 text-slate-800 font-bold">
                    <td className="p-1.5 border border-slate-200">TOTAL</td>
                    <td className="p-1.5 border border-slate-200 text-center text-green-800">46/50</td>
                    <td className="p-1.5 border border-slate-200 text-center text-emerald-800">44/50</td>
                    <td className="p-1.5 border border-slate-200 text-center text-teal-800">45/50</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-emerald-50 rounded-xl p-3.5 mt-3 border border-emerald-200">
              <span className="block text-xs font-bold text-slate-800">Vencedor e Recomendação: DESIGN A</span>
              <p className="text-[11px] text-slate-700 mt-1 leading-relaxed">
                <strong>Justificativa:</strong> O <strong>Design A</strong> obteve a maior nota porque o perfil da Dona Lurdes exige áreas de toque massivas (mínimo de 64px de altura), fontes grandes de excelente legibilidade e telas com baixíssima densidade de informação. Embora o <i>Design B</i> seja mais elegante e o <i>Design C</i> ofereça familiaridade imediata, o <strong>Design A</strong> previne erros de digitação e garante que uma pessoa com baixa visão e pouca afinidade com o mundo digital opere o app de forma 100% autônoma.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Se o painel estiver oculto, mostra um botão pequeno para reabri-lo */}
      {!showConfigPanel && (
        <button
          onClick={() => setShowConfigPanel(true)}
          className="bg-white border border-slate-200 text-xs font-bold text-slate-700 px-4 py-2 rounded-full shadow-lg mb-4 flex items-center gap-1.5 hover:bg-slate-50"
        >
          <Star className="text-amber-500 fill-amber-500" size={16} />
          Ver Tabela Comparativa de Designs (Notas)
        </button>
      )}

      {/* CONTAINER DO CELULAR ANDROID DE ALTA FIDELIDADE */}
      <div className="w-full max-w-md bg-[#121212] rounded-[50px] p-4.5 shadow-2xl border-4 border-slate-700 relative overflow-hidden flex flex-col min-h-[820px]">
        {/* Detalhes do hardware do celular */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-32 h-5.5 bg-[#121212] rounded-full z-50 flex items-center justify-center gap-1.5 border border-slate-800">
          <div className="w-3 h-3 rounded-full bg-slate-800"></div>
          <div className="w-12 h-1.5 rounded-full bg-slate-800"></div>
        </div>

        {/* TELA INTERNA DO CELULAR */}
        <div className={`flex-1 rounded-[38px] ${style.bg} flex flex-col overflow-hidden relative pb-18 pt-4`}>

          {/* TOAST NOTIFICATION (Alerta de automação do sistema) */}
          {toast && (
            <div className="absolute top-6 left-4 right-4 z-50 bg-slate-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-emerald-500 animate-bounce">
              <CheckCircle className="text-emerald-400 shrink-0" size={24} />
              <p className="text-sm font-bold">{toast}</p>
            </div>
          )}

          {/* CABEÇALHO DO APLICATIVO */}
          {screen === 'inicio' ? (
            <header className={`${style.header} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-2xl">🌱</span>
                </div>
                <div>
                  <h1 className={activeDesign === 'A' ? 'text-2xl font-black text-white' : 'text-xl font-bold text-slate-800'}>
                    Horta da Dona Lurdes
                  </h1>
                  <p className={activeDesign === 'A' ? 'text-sm text-green-100 font-bold' : 'text-xs text-slate-500'}>
                    Aplicativo de Controle
                  </p>
                </div>
              </div>
            </header>
          ) : (
            <header className={`${style.header} flex items-center gap-3`}>
              <button
                onClick={() => setScreen('inicio')}
                className={`p-1 rounded-full ${activeDesign === 'A' ? 'hover:bg-green-800 text-white' : 'hover:bg-slate-100 text-slate-700'}`}
                title="Voltar ao início"
              >
                <ChevronLeft size={activeDesign === 'A' ? 32 : 24} />
              </button>
              <div>
                <h1 className={activeDesign === 'A' ? 'text-2xl font-black text-white' : 'text-lg font-bold text-slate-800'}>
                  {screen === 'producao' && 'Produção da Semana'}
                  {screen === 'editar_produto' && (editingProduct?.id ? 'Editar Produto' : 'Cadastrar Novo Produto')}
                  {screen === 'clientes' && 'Meus Clientes'}
                  {screen === 'pedidos' && 'Pedidos da Semana'}
                  {screen === 'detalhes_pedido' && 'Detalhes do Pedido'}
                  {screen === 'separacao' && 'Lista de Separação'}
                  {screen === 'entregas' && 'Entregas de Sábado'}
                  {screen === 'configuracoes' && 'Configurações'}
                </h1>
                <p className={activeDesign === 'A' ? 'text-sm text-green-100 font-bold' : 'text-xs text-slate-500'}>
                  {screen === 'producao' && 'O que temos para vender na sexta'}
                  {screen === 'editar_produto' && 'Preencha os dados do produto'}
                  {screen === 'clientes' && 'Lista de pessoas conhecidas'}
                  {screen === 'pedidos' && 'Acompanhamento de pagamentos Pix'}
                  {screen === 'detalhes_pedido' && `Pedido de ${selectedOrder?.clientName}`}
                  {screen === 'separacao' && 'Separe as sacolas antes de sair'}
                  {screen === 'entregas' && 'Sua rota de entregas otimizada'}
                  {screen === 'configuracoes' && 'Configurações gerais do sistema'}
                </p>
              </div>
            </header>
          )}

          {/* ÁREA DE CONTEÚDO DA TELA */}
          <main className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">

            {/* 1. TELA DE INÍCIO */}
            {screen === 'inicio' && (
              <div className="space-y-4">
                {/* Saudação calorosa */}
                <div className={`${style.card} border-l-8 border-green-600`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">👵🌱</span>
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">Bom dia, Dona Lurdes!</h2>
                      <p className="text-xs text-slate-500">Que sua colheita seja maravilhosa hoje.</p>
                    </div>
                  </div>
                </div>

                {/* Bloco de Ação Recomendada Inteligente */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-5 border-2 border-green-300 shadow-sm relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 opacity-10">
                    <HelpCircle size={120} className="text-green-800" />
                  </div>
                  <span className="bg-green-600 text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full tracking-wider">
                    Próximo Passo Recomendado
                  </span>
                  <h3 className="text-lg font-black text-green-900 mt-2">{recommendedAction.text}</h3>
                  <p className="text-xs text-green-800 mt-1 mb-4 leading-relaxed">{recommendedAction.desc}</p>

                  <button onClick={recommendedAction.action} className={style.btnPrimary}>
                    <span>Fazer isso agora</span>
                    <ChevronRight size={activeDesign === 'A' ? 24 : 18} />
                  </button>
                </div>

                {/* Resumo Financeiro e Quantidades */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Vendido</span>
                    <span className="text-xl font-black text-emerald-700 block mt-1">
                      R$ {totalSold.toFixed(2)}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium block mt-0.5">Soma de pedidos pagos</span>
                  </div>
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pedidos Totais</span>
                    <span className="text-xl font-black text-slate-700 block mt-1">
                      {orders.length} pedidos
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium block mt-0.5">Recebidos na semana</span>
                  </div>
                </div>

                {/* Situação Detalhada dos Pedidos */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-50 pb-2">
                    Situação da Produção e Pagamentos
                  </h4>

                  <div className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                      <span className="text-sm font-semibold text-slate-700">Produção Publicada</span>
                    </div>
                    <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">Sim (Sexta)</span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                      <span className="text-sm font-semibold text-slate-700">Pedidos Pagos (Pix)</span>
                    </div>
                    <span className="text-xs font-bold bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full">
                      {orders.filter(o => o.status === 'pago').length} pagos
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                      <span className="text-sm font-semibold text-slate-700">Aguardando Pagamento</span>
                    </div>
                    <span className="text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full">
                      {orders.filter(o => o.status === 'aguardando').length} pendentes
                    </span>
                  </div>
                </div>

                {/* Seção Futura Informativa (Segunda versão) */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-dashed border-slate-200">
                  <div className="flex gap-2 items-center text-slate-500">
                    <Info size={16} />
                    <span className="text-xs font-bold">Futuro (Próxima versão):</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Nesta área, você terá a previsão do horário das entregas e o relatório dos produtos mais vendidos semanalmente.
                  </p>
                </div>
              </div>
            )}

            {/* 2. TELA DE PRODUÇÃO DA SEMANA */}
            {screen === 'producao' && (
              <div className="space-y-4">
                {/* Ações principais do topo da produção */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleRepeatLastWeek}
                    className="p-3 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl border border-slate-200 flex flex-col items-center justify-center gap-1 shadow-sm text-center"
                  >
                    <RefreshCw className="text-green-600" size={24} />
                    <span className="text-xs font-bold">Repetir semana anterior</span>
                    <span className="text-[8px] text-slate-400">Copia produtos</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingProduct({
                        id: '',
                        name: '',
                        unit: 'unidade',
                        price: 0,
                        availableQty: 0,
                        image: IMAGES.couve,
                        available: true
                      });
                      setScreen('editar_produto');
                    }}
                    className="p-3 bg-white hover:bg-slate-50 text-slate-700 rounded-2xl border border-slate-200 flex flex-col items-center justify-center gap-1 shadow-sm text-center"
                  >
                    <Plus className="text-green-600" size={24} />
                    <span className="text-xs font-bold">Adicionar produto</span>
                    <span className="text-[8px] text-slate-400">Novo cadastro</span>
                  </button>
                </div>

                {/* Lista de produtos da semana */}
                <div className="space-y-3">
                  {products.map(product => (
                    <div
                      key={product.id}
                      className={`${style.card} flex gap-4 items-center ${!product.available ? 'opacity-55' : ''}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 rounded-2xl object-cover shadow-xs shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-slate-800 truncate">{product.name}</h3>
                        <p className="text-xs text-slate-500">
                          Preço: <span className="font-bold text-slate-800">R$ {product.price.toFixed(2)}</span> por {product.unit}
                        </p>
                        <p className="text-xs text-slate-500">
                          Disponível: <span className="font-bold text-green-700">{product.availableQty} {product.unit}s</span>
                        </p>
                        {product.note && (
                          <p className="text-[10px] text-emerald-600 italic mt-0.5 truncate">
                            * {product.note}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setEditingProduct({ ...product });
                            setScreen('editar_produto');
                          }}
                          className="p-2 hover:bg-slate-100 rounded-full text-slate-600"
                          title="Editar"
                        >
                          <Edit size={20} />
                        </button>
                        <button
                          onClick={() => {
                            setProducts(products.map(p => p.id === product.id ? { ...p, available: !p.available } : p));
                            showToast(`${product.name} marcado como ${product.available ? 'Indisponível' : 'Disponível'}`);
                          }}
                          className={`p-2 rounded-full border ${product.available ? 'border-red-100 bg-red-50 text-red-600 hover:bg-red-100' : 'border-green-100 bg-green-50 text-green-600 hover:bg-green-100'}`}
                          title={product.available ? 'Marcar como indisponível' : 'Marcar como disponível'}
                        >
                          {product.available ? <Trash2 size={16} /> : <Check size={16} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Botão de Enviar lista no WhatsApp */}
                <button
                  onClick={() => setShowPublishConfirm(true)}
                  className={`${style.btnSuccess} py-4`}
                >
                  <Share2 size={24} />
                  <span>Publicar no WhatsApp</span>
                </button>
              </div>
            )}

            {/* CONFIRMAÇÃO DE PUBLICAÇÃO (Overlay/Modal simplificado para prevenir erros) */}
            {showPublishConfirm && (
              <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-3xl p-6 w-full max-w-sm space-y-6 shadow-2xl text-center">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Share2 size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-800">Deseja enviar esta lista para os clientes?</h3>
                    <p className="text-xs text-slate-500">
                      Iremos enviar automaticamente a tabela de produtos atualizada para os {clients.filter(c => c.receivesWeeklyList).length} clientes ativos no WhatsApp.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={handleConfirmPublish}
                      className={style.btnPrimary}
                    >
                      <Check size={20} />
                      <span>Sim, publicar</span>
                    </button>
                    <button
                      onClick={() => setShowPublishConfirm(false)}
                      className={style.btnSecondary}
                    >
                      <span>Voltar e revisar</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 3. TELA DE ADICIONAR OU EDITAR PRODUTO */}
            {screen === 'editar_produto' && editingProduct && (
              <div className="space-y-4">
                {/* Card de Upload de Imagem Simulado */}
                <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col items-center gap-3">
                  <img
                    src={editingProduct.image || IMAGES.couve}
                    alt="Foto do produto"
                    className="w-32 h-32 rounded-3xl object-cover border-4 border-emerald-50 shadow-md"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        // Simula rotação de fotos de amostra para reuso fácil
                        const keys = Object.keys(IMAGES) as Array<keyof typeof IMAGES>;
                        const randomKey = keys[Math.floor(Math.random() * keys.length)];
                        setEditingProduct({ ...editingProduct, image: IMAGES[randomKey] });
                        showToast('Foto do produto alterada com sucesso!');
                      }}
                      className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200"
                    >
                      Reutilizar Foto
                    </button>
                    <button
                      onClick={() => showToast('Câmera aberta!')}
                      className="text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200"
                    >
                      Tirar Foto
                    </button>
                  </div>
                </div>

                {/* Formulário curto e amigável */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Nome do Produto
                    </label>
                    <input
                      type="text"
                      className={style.input}
                      placeholder="Ex: Alface, Couve, Tomate..."
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">
                      Unidade de Venda
                    </label>
                    {/* Botões grandes para seleção rápida de unidade */}
                    <div className="grid grid-cols-3 gap-2">
                      {(['unidade', 'maço', 'quilo', 'dúzia', 'caixa', 'outro'] as const).map(unit => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => setEditingProduct({ ...editingProduct, unit })}
                          className={`py-3 px-2 rounded-xl border text-xs font-bold text-center capitalize transition-all ${editingProduct.unit === unit ? 'border-green-600 bg-green-50 text-green-800' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                        Preço (R$)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className={style.input}
                        placeholder="Ex: 4.50"
                        value={editingProduct.price || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                        Disponível
                      </label>
                      <input
                        type="number"
                        className={style.input}
                        placeholder="Ex: 20"
                        value={editingProduct.availableQty || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, availableQty: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Vídeo demonstrativo (Opcional)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        className={style.input}
                        placeholder="Link do vídeo ou clique para gravar"
                        value={editingProduct.videoUrl || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, videoUrl: e.target.value })}
                      />
                      <button
                        type="button"
                        onClick={() => showToast('Gravador de vídeo aberto!')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-green-600"
                        title="Gravar vídeo"
                      >
                        <Video size={20} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Observação (Opcional)
                    </label>
                    <textarea
                      className={`${style.input} min-h-[80px] resize-none`}
                      placeholder="Ex: Folhas lavadas, produto orgânico..."
                      value={editingProduct.note || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, note: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!editingProduct.name) {
                      showToast('Por favor, informe o nome do produto.');
                      return;
                    }
                    if (editingProduct.id) {
                      setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
                      showToast('Produto atualizado com sucesso!');
                    } else {
                      const newProduct: Product = {
                        ...editingProduct,
                        id: String(Date.now()),
                        image: editingProduct.image || IMAGES.couve
                      };
                      setProducts([...products, newProduct]);
                      showToast('Novo produto cadastrado com sucesso!');
                    }
                    setScreen('producao');
                  }}
                  className={style.btnPrimary}
                >
                  <Check size={20} />
                  <span>Salvar produto</span>
                </button>
              </div>
            )}

            {/* 4. TELA DE CLIENTES */}
            {screen === 'clientes' && (
              <div className="space-y-4">
                {/* Campo de Busca Simples */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar cliente pelo nome..."
                    className={`${style.input} pl-10`}
                    value={clientSearch}
                    onChange={(e) => setClientSearch(e.target.value)}
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                </div>

                {/* Lista de Clientes */}
                <div className="space-y-3">
                  {clients
                    .filter(c => c.name.toLowerCase().includes(clientSearch.toLowerCase()))
                    .map(client => (
                      <div key={client.id} className={style.card}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-base font-bold text-slate-800">{client.name}</h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                              <Phone size={12} />
                              {client.phone}
                            </p>
                          </div>

                          {/* Alternar Recebimento da Lista Semanal */}
                          <button
                            onClick={() => {
                              setClients(clients.map(c => c.id === client.id ? { ...c, receivesWeeklyList: !c.receivesWeeklyList } : c));
                              showToast(`Envio semanal de ${client.name} ${!client.receivesWeeklyList ? 'ativado' : 'desativado'}`);
                            }}
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${client.receivesWeeklyList ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-50 text-slate-500 border-slate-200'}`}
                          >
                            {client.receivesWeeklyList ? 'Envia Semanal' : 'Não Envia'}
                          </button>
                        </div>

                        <div className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 space-y-1">
                          <p className="flex items-center gap-1">
                            <MapPin className="text-slate-400 shrink-0" size={12} />
                            {client.address}
                          </p>
                          {client.refPoint && (
                            <p className="text-[10px] text-slate-500 italic ml-4">
                              Ref: {client.refPoint}
                            </p>
                          )}
                        </div>

                        <div className="flex justify-end gap-2 mt-3">
                          <button
                            onClick={() => {
                              // Edição simples de endereço diretamente no card para simplificar
                              const newAddress = prompt('Digite o novo endereço:', client.address);
                              if (newAddress) {
                                setClients(clients.map(c => c.id === client.id ? { ...c, address: newAddress } : c));
                                showToast('Endereço atualizado com sucesso!');
                              }
                            }}
                            className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
                          >
                            Editar Endereço
                          </button>
                          <a
                            href={`https://wa.me/${client.phone.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-bold text-white bg-green-600 px-3 py-1.5 rounded-lg flex items-center gap-1"
                          >
                            <Phone size={12} />
                            Chamar
                          </a>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Adicionar Cliente */}
                <button
                  onClick={() => {
                    const name = prompt('Nome do Cliente:');
                    if (!name) return;
                    const phone = prompt('Telefone do Cliente:', '(75) 9');
                    const address = prompt('Endereço do Cliente:');
                    if (name && phone && address) {
                      setClients([...clients, {
                        id: String(Date.now()),
                        name,
                        phone,
                        address,
                        receivesWeeklyList: true
                      }]);
                      showToast('Novo cliente adicionado com sucesso!');
                    }
                  }}
                  className={style.btnPrimary}
                >
                  <Plus size={20} />
                  <span>Adicionar cliente</span>
                </button>
              </div>
            )}

            {/* 5. TELA DE PEDIDOS */}
            {screen === 'pedidos' && (
              <div className="space-y-4">
                {/* Abas de Filtros Simples */}
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {(['todos', 'pago', 'aguardando', 'entregue'] as const).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setOrderFilter(filter)}
                      className={`text-xs font-extrabold px-3.5 py-2.5 rounded-full capitalize shrink-0 transition-all ${orderFilter === filter ? 'bg-green-700 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                    >
                      {filter === 'todos' ? 'Todos os Pedidos' : filter === 'pago' ? 'Pagos (Pix)' : filter === 'aguardando' ? 'Aguardando Pix' : 'Entregues'}
                    </button>
                  ))}
                </div>

                {/* Lista de Pedidos */}
                <div className="space-y-3">
                  {orders
                    .filter(o => orderFilter === 'todos' ? true : o.status === orderFilter)
                    .map(order => (
                      <div
                        key={order.id}
                        onClick={() => {
                          setSelectedOrder(order);
                          setScreen('detalhes_pedido');
                        }}
                        className={`${style.card} cursor-pointer hover:border-green-400 transition-all`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-base font-bold text-slate-800">{order.clientName}</h3>
                            <p className="text-xs text-slate-500">
                              {order.items.reduce((sum, item) => sum + item.qty, 0)} itens • {order.time}
                            </p>
                          </div>

                          {/* Badge de status correspondente */}
                          <div>
                            {order.status === 'pago' && <span className={style.badgePago}>Pago</span>}
                            {order.status === 'aguardando' && <span className={style.badgeAguardando}>Aguardando Pix</span>}
                            {order.status === 'entregue' && <span className={style.badgeEntregue}>Entregue</span>}
                            {order.status === 'cancelado' && <span className={style.badgeCancelado}>Cancelado</span>}
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                          <span className="text-xs font-semibold text-slate-500">Valor Total:</span>
                          <span className="text-base font-black text-slate-800">
                            R$ {order.totalValue.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 6. TELA DE DETALHES DO PEDIDO */}
            {screen === 'detalhes_pedido' && selectedOrder && (
              <div className="space-y-4">
                {/* Resumo do Cliente */}
                <div className={style.card}>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cliente</span>
                  <h2 className="text-lg font-bold text-slate-800 mt-1">{selectedOrder.clientName}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedOrder.address}</p>
                </div>

                {/* Tabela de Produtos Pedidos */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Produtos Solicitados
                  </h3>

                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-1">
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {item.qty} {item.unit === 'quilo' ? 'kg' : item.unit}s de {item.productName}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Preço unitário: R$ {item.price.toFixed(2)}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-slate-700">
                        R$ {(item.qty * item.price).toFixed(2)}
                      </span>
                    </div>
                  ))}

                  <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-2">
                    <span className="text-sm font-bold text-slate-800">Valor Total:</span>
                    <span className="text-xl font-black text-green-700">
                      R$ {selectedOrder.totalValue.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Comprovante do PIX e Status de Pagamento */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status do Pagamento</h3>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${selectedOrder.status === 'pago' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                      <span className="text-sm font-bold text-slate-800 capitalize">{selectedOrder.status}</span>
                    </div>
                    {selectedOrder.paymentProofUrl && (
                      <button
                        onClick={() => setShowProofModal(selectedOrder.paymentProofUrl || null)}
                        className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100"
                      >
                        Ver Comprovante
                      </button>
                    )}
                  </div>
                </div>

                {/* Ações Rápidas */}
                <div className="space-y-2">
                  <a
                    href={`https://wa.me/${clients.find(c => c.id === selectedOrder.clientId)?.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`${style.btnSecondary} py-4`}
                  >
                    <Phone size={18} />
                    <span>Falar no WhatsApp</span>
                  </a>

                  <button
                    onClick={() => showToast(`Mapa aberto para: ${selectedOrder.address}`)}
                    className={`${style.btnSecondary} py-4`}
                  >
                    <Navigation size={18} />
                    <span>Abrir endereço no mapa</span>
                  </button>

                  {selectedOrder.status === 'pago' && (
                    <button
                      onClick={() => {
                        setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: 'entregue' } : o));
                        setSelectedOrder({ ...selectedOrder, status: 'entregue' });
                        showToast('Pedido marcado como entregue com sucesso!');
                      }}
                      className={style.btnPrimary}
                    >
                      <Check size={20} />
                      <span>Marcar como entregue</span>
                    </button>
                  )}

                  {selectedOrder.status === 'aguardando' && (
                    <button
                      onClick={() => {
                        setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: 'pago' } : o));
                        setSelectedOrder({ ...selectedOrder, status: 'pago' });
                        showToast('Pagamento confirmado!');
                      }}
                      className={style.btnPrimary}
                    >
                      <Check size={20} />
                      <span>Confirmar Pagamento (Pix)</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* MODAL DO COMPROVANTE DO PIX */}
            {showProofModal && (
              <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
                <div className="bg-white rounded-3xl p-5 w-full max-w-sm space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-slate-800">Comprovante Pix</h3>
                    <button onClick={() => setShowProofModal(null)} className="p-1">
                      <X size={20} />
                    </button>
                  </div>
                  <img src={showProofModal} alt="Comprovante Pix" className="w-full rounded-2xl border" />
                  <button onClick={() => setShowProofModal(null)} className={style.btnPrimary}>
                    <span>Fechar</span>
                  </button>
                </div>
              </div>
            )}

            {/* 7. TELA DE LISTA DE SEPARAÇÃO */}
            {screen === 'separacao' && (
              <div className="space-y-4">
                {/* Seleção do tipo de visualização */}
                <div className="flex bg-white rounded-2xl p-1 border border-slate-200">
                  <button
                    onClick={() => setSeparationView('produto')}
                    className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${separationView === 'produto' ? 'bg-green-700 text-white shadow-xs' : 'text-slate-600'}`}
                  >
                    Por produto (Colocar no carro)
                  </button>
                  <button
                    onClick={() => setSeparationView('cliente')}
                    className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${separationView === 'cliente' ? 'bg-green-700 text-white shadow-xs' : 'text-slate-600'}`}
                  >
                    Por cliente (Montar sacolas)
                  </button>
                </div>

                {/* Visualização: POR PRODUTO */}
                {separationView === 'produto' && (
                  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Total a colher e organizar:
                    </h3>

                    {/* Alface Crespa */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-50">
                      <span className="text-base font-bold text-slate-800">Alface Crespa</span>
                      <span className="text-lg font-black text-green-700">5 unidades</span>
                    </div>

                    {/* Coentro */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-50">
                      <span className="text-base font-bold text-slate-800">Coentro</span>
                      <span className="text-lg font-black text-green-700">3 maços</span>
                    </div>

                    {/* Tomate */}
                    <div className="flex justify-between items-center py-2 border-b border-slate-50">
                      <span className="text-base font-bold text-slate-800">Tomate Cereja</span>
                      <span className="text-lg font-black text-green-700">5 kg</span>
                    </div>

                    {/* Cenoura */}
                    <div className="flex justify-between items-center py-2">
                      <span className="text-base font-bold text-slate-800">Cenoura Orgânica</span>
                      <span className="text-lg font-black text-green-700">3 kg</span>
                    </div>
                  </div>
                )}

                {/* Visualização: POR CLIENTE */}
                {separationView === 'cliente' && (
                  <div className="space-y-3">
                    {orders.map(order => (
                      <div key={order.id} className={style.card}>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-base font-bold text-slate-800">{order.clientName}</h3>
                          <span className={order.separated ? 'text-green-700 text-xs font-bold flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded-full' : 'text-slate-400 text-xs font-semibold'}>
                            {order.separated ? 'Separado' : 'A separar'}
                          </span>
                        </div>

                        {/* Detalhes do item para separação */}
                        <div className="space-y-1.5 mb-3 bg-slate-50 rounded-xl p-3">
                          {order.items.map((item, idx) => (
                            <p key={idx} className="text-xs text-slate-700 font-medium">
                              • {item.qty} {item.unit === 'quilo' ? 'kg' : item.unit}s de {item.productName}
                            </p>
                          ))}
                        </div>

                        {/* Caixa grande e intuitiva para marcar como separado */}
                        <button
                          onClick={() => {
                            setOrders(orders.map(o => o.id === order.id ? { ...o, separated: !o.separated } : o));
                            showToast(`Pedido de ${order.clientName} marcado como ${!order.separated ? 'SEPARADO' : 'PENDENTE'}`);
                          }}
                          className={`w-full py-3.5 px-4 rounded-xl border-2 flex items-center justify-center gap-2 font-bold transition-all ${order.separated ? 'bg-green-600 border-green-600 text-white' : 'bg-white border-slate-300 text-slate-700'}`}
                        >
                          <CheckSquare size={20} />
                          <span>{order.separated ? 'Pedido Separado!' : 'Marcar como Separado'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Ação final recomendada */}
                <button
                  onClick={() => setScreen('entregas')}
                  className={style.btnPrimary}
                >
                  <Truck size={20} />
                  <span>Ver Rota de Entregas</span>
                </button>
              </div>
            )}

            {/* 8. TELA DE ENTREGAS E ROTA DE SÁBADO */}
            {screen === 'entregas' && (
              <div className="space-y-4">
                {/* Mapa Fictício Estilizado de Alta Fidelidade */}
                <div className="bg-sky-100 rounded-3xl h-44 relative overflow-hidden border-2 border-slate-200 shadow-sm flex items-center justify-center">
                  {/* Linhas de grade simulando ruas */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                  {/* Marcadores fictícios */}
                  <div className="absolute top-8 left-12 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">1</div>
                  <div className="absolute bottom-12 right-24 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">2</div>
                  <div className="absolute top-20 right-10 w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">3</div>

                  {/* Ícone central do mapa */}
                  <div className="z-10 bg-white/90 backdrop-blur-xs py-2 px-4 rounded-full shadow-md border border-sky-200 flex items-center gap-2">
                    <MapPin className="text-red-500 fill-red-500 animate-bounce" size={18} />
                    <span className="text-xs font-bold text-slate-800">Mapa das Entregas de Sábado</span>
                  </div>
                </div>

                {/* Informação sobre os pedidos elegíveis */}
                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 flex gap-2">
                  <Info className="text-emerald-700 shrink-0" size={18} />
                  <p className="text-xs text-emerald-800 leading-relaxed font-semibold">
                    A rota contém somente os pedidos com status <strong>Pago</strong>.
                  </p>
                </div>

                {/* Sequência das paradas na rota */}
                <div className="space-y-3">
                  {paidAndActiveOrders.map((order, idx) => (
                    <div key={order.id} className={style.card}>
                      <div className="flex justify-between items-start border-b border-slate-100 pb-2 mb-2">
                        <div>
                          <span className="text-[10px] font-bold text-emerald-700 uppercase bg-emerald-50 px-2 py-0.5 rounded-full">
                            {idx + 1}ª Parada da Entrega
                          </span>
                          <h3 className="text-base font-bold text-slate-800 mt-1">{order.clientName}</h3>
                        </div>
                        <span className="text-xs font-bold text-slate-500">
                          R$ {order.totalValue.toFixed(2)}
                        </span>
                      </div>

                      <div className="space-y-1 text-xs text-slate-600 mb-4">
                        <p className="flex items-center gap-1">
                          <MapPin size={12} className="text-slate-400 shrink-0" />
                          {order.address}
                        </p>
                        {order.refPoint && (
                          <p className="text-[10px] text-slate-500 italic ml-4">
                            Ponto de ref: {order.refPoint}
                          </p>
                        )}
                        <p className="text-[10px] text-green-700 font-bold ml-4">
                          Pedido Pago & Separado em sacola
                        </p>
                      </div>

                      {/* Botões de Ação Grandes */}
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => showToast(`Abrindo GPS para: ${order.address}`)}
                          className="py-3 px-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 shadow-sm"
                        >
                          <Navigation className="text-emerald-600" size={18} />
                          <span>Abrir GPS</span>
                        </button>

                        <button
                          onClick={() => {
                            setOrders(orders.map(o => o.id === order.id ? { ...o, status: 'entregue' } : o));
                            showToast(`Pedido de ${order.clientName} entregue!`);
                          }}
                          className="py-3 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 shadow-sm"
                        >
                          <Check className="text-white" size={18} />
                          <span>Entregue</span>
                        </button>

                        <button
                          onClick={() => {
                            showToast(`Mensagem enviada no WhatsApp informando que a Sra. ausente.`);
                          }}
                          className="py-3 px-2 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded-xl text-xs font-bold flex flex-col items-center justify-center gap-1 shadow-sm"
                        >
                          <AlertTriangle className="text-amber-600" size={18} />
                          <span>Ausente</span>
                        </button>
                      </div>
                    </div>
                  ))}

                  {paidAndActiveOrders.length === 0 && (
                    <div className="bg-white rounded-2xl p-6 text-center border">
                      <span className="text-3xl block">🏁</span>
                      <p className="text-sm text-slate-500 font-bold mt-2">Nenhuma entrega agendada para hoje.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 9. TELA DE CONFIGURAÇÕES */}
            {screen === 'configuracoes' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Horário de Divulgação Semanal
                    </label>
                    <input
                      type="text"
                      className={style.input}
                      value={settings.broadcastTime}
                      onChange={(e) => setSettings({ ...settings, broadcastTime: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Prazo Limite para Pedidos
                    </label>
                    <input
                      type="text"
                      className={style.input}
                      value={settings.orderDeadline}
                      onChange={(e) => setSettings({ ...settings, orderDeadline: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Sua Chave Pix para Recebimento
                    </label>
                    <input
                      type="text"
                      className={style.input}
                      value={settings.pixKey}
                      onChange={(e) => setSettings({ ...settings, pixKey: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Ponto Inicial da Rota
                    </label>
                    <input
                      type="text"
                      className={style.input}
                      value={settings.routeStartAddress}
                      onChange={(e) => setSettings({ ...settings, routeStartAddress: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">
                      Mensagem Padrão do WhatsApp
                    </label>
                    <textarea
                      className={`${style.input} min-h-[100px] resize-none`}
                      value={settings.defaultMessage}
                      onChange={(e) => setSettings({ ...settings, defaultMessage: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  onClick={() => showToast('Configurações salvas e aplicadas!')}
                  className={style.btnPrimary}
                >
                  <Check size={20} />
                  <span>Salvar Configurações</span>
                </button>
              </div>
            )}

          </main>

          {/* BARRA DE NAVEGAÇÃO INFERIOR */}
          <nav className={`${style.footerNav} absolute bottom-0 left-0 right-0 z-40`}>

            {/* Opção 1: Produção */}
            <button
              onClick={() => setScreen('producao')}
              className={screen === 'producao' ? style.navItemActive : style.navItemInactive}
            >
              <ShoppingBag size={activeDesign === 'A' ? 28 : 22} />
              <span className={activeDesign === 'A' ? 'text-xs font-black' : 'text-[10px]'}>Produção</span>
            </button>

            {/* Opção 2: Pedidos */}
            <button
              onClick={() => setScreen('pedidos')}
              className={screen === 'pedidos' ? style.navItemActive : style.navItemInactive}
            >
              <FileText size={activeDesign === 'A' ? 28 : 22} />
              <span className={activeDesign === 'A' ? 'text-xs font-black' : 'text-[10px]'}>Pedidos</span>
            </button>

            {/* Opção Nova: Clientes (Navegação Central Útil) */}
            <button
              onClick={() => setScreen('clientes')}
              className={screen === 'clientes' ? style.navItemActive : style.navItemInactive}
            >
              <Users size={activeDesign === 'A' ? 28 : 22} />
              <span className={activeDesign === 'A' ? 'text-xs font-black' : 'text-[10px]'}>Clientes</span>
            </button>

            {/* Opção 3: Entregas */}
            <button
              onClick={() => setScreen('separacao')}
              className={screen === 'separacao' || screen === 'entregas' ? style.navItemActive : style.navItemInactive}
            >
              <Truck size={activeDesign === 'A' ? 28 : 22} />
              <span className={activeDesign === 'A' ? 'text-xs font-black' : 'text-[10px]'}>Entregas</span>
            </button>

            {/* Opção 4: Configurações */}
            <button
              onClick={() => setScreen('configuracoes')}
              className={screen === 'configuracoes' ? style.navItemActive : style.navItemInactive}
            >
              <Settings size={activeDesign === 'A' ? 28 : 22} />
              <span className={activeDesign === 'A' ? 'text-xs font-black' : 'text-[10px]'}>Ajustes</span>
            </button>

          </nav>

        </div>
      </div>
    </div>
  );
}
