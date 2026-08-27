/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  Settings,
  ChevronLeft,
  Plus, 
  AlertCircle,
  CheckCircle2, 
  XCircle, 
  Info,
  Filter,
  Thermometer,
  Sun,
  Shirt,
  Layers,
  HelpCircle,
  RefreshCw,
  Globe,
  Instagram,
  Calendar,
  User,
  Camera,
  Sliders,
  Check,
  Building2,
  Navigation,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UserProfile,
  SkinTone,
  Store,
  Product,
  SearchFilters,
  WeatherData,
  StoreDiagnostic,
  SearchMetrics,
  Look,
  APIKeys,
  Screen
} from './types';
import { WeatherService } from './services/WeatherService';
import { GooglePlacesService } from './services/GooglePlacesService';
import { RealProductSearchService } from './services/RealProductSearchService';
import { RecommendationEngine } from './services/RecommendationEngine';
import { VirtualTryOnService } from './services/VirtualTryOnService';

// Default initial user profile
const INITIAL_USER: UserProfile = {
  name: 'Usuária BuscaLook',
  skinTone: 'Média',
  heightCm: 165,
  bustCm: 90,
  waistCm: 74,
  hipCm: 100,
  photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
};

const SKIN_TONES: { tone: SkinTone; color: string; label: string }[] = [
  { tone: 'Muito clara', color: '#F8D7D0', label: 'Muito Clara' },
  { tone: 'Clara', color: '#F3C5A5', label: 'Clara' },
  { tone: 'Média', color: '#D89D7B', label: 'Média / Dourada' },
  { tone: 'Morena', color: '#A06843', label: 'Morena / Jambo' },
  { tone: 'Escura', color: '#563520', label: 'Escura' }
];

export default function App() {
  const [screen, setScreen] = useState<Screen>('try_on_setup');
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER);
  const [apiKeys, setApiKeys] = useState<APIKeys>({});

  // Location & Weather
  const [userLocationName, setUserLocationName] = useState<string>('Salvador, Bahia');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number }>({ lat: -12.9714, lng: -38.5014 }); // Default Salvador
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Stores
  const [availableStores, setAvailableStores] = useState<Store[]>([]);
  const [selectedStores, setSelectedStores] = useState<Store[]>([]);
  const [manualStore, setManualStore] = useState<{
    name: string;
    instagram: string;
    website: string;
    googleMapsUrl: string;
    whatsApp: string;
  }>({ name: '', instagram: '', website: '', googleMapsUrl: '', whatsApp: '' });

  // Search Parameters & Mandatory Constraints
  const [filters, setFilters] = useState<SearchFilters>({
    location: 'Salvador, Bahia',
    selectedStores: [],
    event: 'Evento diurno',
    garmentType: 'Saia midi ou longa',
    preferredBottom: 'midiSkirt',
    requiresSleeves: true,
    stylePreference: 'Elegante e atemporal',
    hotWeather: true,
    colors: ['Marrom', 'Off-white', 'Nude']
  });

  // Results & Diagnostics
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [foundProducts, setFoundProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [generatedLooks, setGeneratedLooks] = useState<Look[]>([]);
  const [metrics, setMetrics] = useState<SearchMetrics>({
    storesSearchedCount: 0,
    storesWithResultsCount: 0,
    productsFoundCount: 0,
    productsPassedFilterCount: 0,
    looksGeneratedCount: 0
  });
  const [diagnostics, setDiagnostics] = useState<StoreDiagnostic[]>([]);

  // Load weather and initial nearby real stores
  useEffect(() => {
    loadWeatherAndStores(userCoords.lat, userCoords.lng, userLocationName);
  }, []);

  const loadWeatherAndStores = async (lat: number, lng: number, locName: string) => {
    const weatherData = await WeatherService.getWeather(lat, lng, locName);
    setWeather(weatherData);

    const stores = await GooglePlacesService.searchNearbyFemaleFashionStores(lat, lng, apiKeys.googlePlacesKey);
    setAvailableStores(stores);
    // Select first 5 real stores by default
    const initialSelected = stores.slice(0, 5);
    setSelectedStores(initialSelected);
  };

  const handleRequestBrowserLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocalização não é suportada neste navegador.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserCoords({ lat, lng });
        const locStr = `Localização Atual (${lat.toFixed(2)}, ${lng.toFixed(2)})`;
        setUserLocationName(locStr);
        await loadWeatherAndStores(lat, lng, locStr);
        setIsLocating(false);
      },
      (err) => {
        setIsLocating(false);
        alert('Não foi possível obter sua localização. Mantendo Salvador, BA.');
      }
    );
  };

  const handleAddManualStore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualStore.name.trim()) return;

    if (selectedStores.length >= 10) {
      alert('Você já selecionou o limite máximo de 10 lojas.');
      return;
    }

    const newStore: Store = {
      id: `manual_${Date.now()}`,
      name: manualStore.name,
      website: manualStore.website || undefined,
      instagram: manualStore.instagram || undefined,
      googleMapsUrl: manualStore.googleMapsUrl || undefined,
      whatsApp: manualStore.whatsApp || undefined,
      isManual: true,
      distanceKm: 0,
      address: 'Cadastrada manualmente'
    };

    setAvailableStores([newStore, ...availableStores]);
    setSelectedStores([...selectedStores, newStore]);
    setManualStore({ name: '', instagram: '', website: '', googleMapsUrl: '', whatsApp: '' });
    setScreen('store_selection');
  };

  const handleToggleStoreSelection = (store: Store) => {
    const exists = selectedStores.some((s) => s.id === store.id);
    if (exists) {
      setSelectedStores(selectedStores.filter((s) => s.id !== store.id));
    } else {
      if (selectedStores.length >= 10) {
        alert('Você pode selecionar no máximo 10 lojas.');
        return;
      }
      setSelectedStores([...selectedStores, store]);
    }
  };

  const handleRunRealSearch = async () => {
    if (selectedStores.length === 0) {
      alert('Selecione pelo menos 1 loja para iniciar a pesquisa real.');
      return;
    }

    setScreen('search_progress');
    setIsSearching(true);

    const currentFilters: SearchFilters = {
      ...filters,
      location: userLocationName,
      lat: userCoords.lat,
      lng: userCoords.lng,
      selectedStores
    };

    // Execute real search without mock fallback
    const result = await RealProductSearchService.searchRealProducts(currentFilters, apiKeys);

    // Filter real products according to strict rules
    const passedProducts = RecommendationEngine.filterProducts(result.allFoundProducts, currentFilters);

    // Compose looks solely with filtered real items
    const looks = RecommendationEngine.composeLooks(passedProducts);

    const finalMetrics: SearchMetrics = {
      ...result.metrics,
      productsPassedFilterCount: passedProducts.length,
      looksGeneratedCount: looks.length
    };

    setFoundProducts(result.allFoundProducts);
    setFilteredProducts(passedProducts);
    setGeneratedLooks(looks);
    setMetrics(finalMetrics);
    setDiagnostics(result.diagnostics);

    setIsSearching(false);
    setScreen('results');
  };

  // Header component
  const Header = ({ title, subtitle, showBack, onBack }: { title: string; subtitle?: string; showBack?: boolean; onBack?: () => void }) => (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300">
            <ChevronLeft size={22} />
          </button>
        )}
        <div>
          <h1 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles size={18} className="text-pink-600" />
            {title}
          </h1>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      <button
        onClick={() => setScreen('api_config')}
        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500"
        title="Configurar Integrações"
      >
        <Settings size={20} />
      </button>
    </header>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
      <div className="max-w-md mx-auto bg-white dark:bg-slate-900 min-h-screen shadow-2xl relative flex flex-col">

        {/* SCREEN 1: Provador Virtual Setup */}
        {screen === 'try_on_setup' && (
          <div className="flex-1 flex flex-col">
            <Header title="BuscaLook" subtitle="Provador Virtual e Tom de Pele" />
            <main className="flex-1 p-5 space-y-6">

              <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl p-5 text-white shadow-lg">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-2 py-0.5 rounded-full">Passo 1 de 3</span>
                <h2 className="text-xl font-bold mt-2">Defina seu perfil físico</h2>
                <p className="text-xs text-rose-100 mt-1 leading-relaxed">
                  A recomendação de cores e caimento utilizará dados reais para analisar peças originais na internet.
                </p>
              </div>

              {/* Skin Tone Selector */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <User size={18} className="text-pink-600" />
                  Tom de Pele (Colorimetria)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {SKIN_TONES.map((st) => (
                    <button
                      key={st.tone}
                      onClick={() => setUserProfile({ ...userProfile, skinTone: st.tone })}
                      className={`flex flex-col items-center p-2 rounded-xl border-2 transition-all ${
                        userProfile.skinTone === st.tone ? 'border-pink-600 bg-pink-50 dark:bg-pink-950/30 scale-105' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: st.color }} />
                      <span className="text-[9px] font-bold mt-1 text-center text-slate-700 dark:text-slate-300">{st.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Photos & Color Palette */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">Paleta Harmoniosa Recomendada</h3>
                    <p className="text-[10px] text-slate-500">
                      {VirtualTryOnService.getColorPalette(userProfile.skinTone).description}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {VirtualTryOnService.getColorPalette(userProfile.skinTone).bestColors.map((color, idx) => (
                    <span key={idx} className="px-2 py-1 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-[10px] font-bold rounded-md border border-slate-200 dark:border-slate-600">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              {/* User Measurements */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Sliders size={18} className="text-pink-600" />
                  Minhas Medidas (Opcional)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Altura (cm)</span>
                    <input
                      type="number"
                      value={userProfile.heightCm || ''}
                      onChange={(e) => setUserProfile({ ...userProfile, heightCm: Number(e.target.value) })}
                      className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Busto (cm)</span>
                    <input
                      type="number"
                      value={userProfile.bustCm || ''}
                      onChange={(e) => setUserProfile({ ...userProfile, bustCm: Number(e.target.value) })}
                      className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Cintura (cm)</span>
                    <input
                      type="number"
                      value={userProfile.waistCm || ''}
                      onChange={(e) => setUserProfile({ ...userProfile, waistCm: Number(e.target.value) })}
                      className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Quadril (cm)</span>
                    <input
                      type="number"
                      value={userProfile.hipCm || ''}
                      onChange={(e) => setUserProfile({ ...userProfile, hipCm: Number(e.target.value) })}
                      className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>
              </div>

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                onClick={() => setScreen('store_selection')}
                className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <span>Avançar para Escolher Lojas</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 2: Seleção e Busca Real de Lojas */}
        {screen === 'store_selection' && (
          <div className="flex-1 flex flex-col">
            <Header
              title="Lojas Reais Próximas"
              subtitle={`${selectedStores.length}/10 Lojas selecionadas`}
              showBack
              onBack={() => setScreen('try_on_setup')}
            />
            <main className="flex-1 p-5 space-y-5 overflow-y-auto">

              {/* Location Header */}
              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl flex items-center justify-between border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Sua Localização</p>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{userLocationName}</p>
                  </div>
                </div>
                <button
                  onClick={handleRequestBrowserLocation}
                  disabled={isLocating}
                  className="px-3 py-1.5 bg-white dark:bg-slate-700 text-pink-600 text-xs font-bold rounded-lg shadow-sm flex items-center gap-1"
                >
                  <Navigation size={14} className={isLocating ? 'animate-spin' : ''} />
                  {isLocating ? 'Buscando...' : 'Usar GPS'}
                </button>
              </div>

              {/* Weather Info */}
              {weather && (
                <div className="bg-amber-50 dark:bg-amber-950/20 p-3 rounded-xl border border-amber-200 dark:border-amber-900/30 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200">
                  <div className="flex items-center gap-2">
                    <Sun size={18} className="text-amber-600" />
                    <span>Clima Real: <strong>{weather.temperature}°C</strong> ({weather.weatherDescription})</span>
                  </div>
                  <span className="font-bold text-[10px] bg-amber-200 dark:bg-amber-900/50 px-2 py-0.5 rounded-full">
                    {weather.isHot ? 'Clima Quente' : 'Ameno'}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Lojas Encontradas ({availableStores.length})
                </h3>
                <button
                  onClick={() => setScreen('manual_store_add')}
                  className="text-xs font-bold text-pink-600 flex items-center gap-1 hover:underline"
                >
                  <Plus size={16} />
                  Cadastrar Loja Manual
                </button>
              </div>

              {/* Stores List */}
              <div className="space-y-3">
                {availableStores.map((store) => {
                  const isSelected = selectedStores.some((s) => s.id === store.id);
                  return (
                    <div
                      key={store.id}
                      onClick={() => handleToggleStoreSelection(store)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-pink-600 bg-pink-50/50 dark:bg-pink-950/20'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-pink-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                            <Building2 size={20} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-slate-900 dark:text-white">{store.name}</h4>
                              {store.isManual && (
                                <span className="text-[9px] bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 font-bold px-1.5 py-0.5 rounded">
                                  Manual
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">{store.address}</p>
                            {store.distanceKm !== undefined && store.distanceKm > 0 && (
                              <p className="text-[10px] text-pink-600 font-bold mt-0.5">Distância: ~{store.distanceKm} km</p>
                            )}
                          </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-pink-600 bg-pink-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                          {isSelected && <Check size={14} />}
                        </div>
                      </div>

                      {/* Store detail links */}
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex flex-wrap gap-3 text-[10px] text-slate-600 dark:text-slate-400">
                        {store.googleMapsUrl && (
                          <a href={store.googleMapsUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 hover:text-pink-600">
                            <MapPin size={12} /> Google Maps
                          </a>
                        )}
                        {store.website && (
                          <a href={store.website} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 hover:text-pink-600">
                            <Globe size={12} /> Website
                          </a>
                        )}
                        {store.instagram && (
                          <a href={store.instagram} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 hover:text-pink-600">
                            <Instagram size={12} /> Instagram
                          </a>
                        )}
                        {store.phone && store.phone !== 'Não informado' && (
                          <span className="text-slate-400">Tel: {store.phone}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                onClick={() => setScreen('search_form')}
                disabled={selectedStores.length === 0}
                className="w-full py-4 bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <span>Configurar Filtros de Busca ({selectedStores.length} Lojas)</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 3: Cadastrar Loja Manualmente */}
        {screen === 'manual_store_add' && (
          <div className="flex-1 flex flex-col">
            <Header title="Cadastrar Loja Manual" showBack onBack={() => setScreen('store_selection')} />
            <form onSubmit={handleAddManualStore} className="flex-1 p-5 space-y-4 overflow-y-auto">
              <div className="bg-pink-50 dark:bg-pink-950/20 p-4 rounded-2xl border border-pink-200 dark:border-pink-900/30 text-xs text-pink-900 dark:text-pink-200">
                Adicione URLs públicas reais da loja. O aplicativo utilizará apenas dados públicos indexados sem inventar peças.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nome da Loja *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sangue Latino"
                  value={manualStore.name}
                  onChange={(e) => setManualStore({ ...manualStore, name: e.target.value })}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Link do Instagram</label>
                <input
                  type="url"
                  placeholder="https://instagram.com/lojasanguelatino"
                  value={manualStore.instagram}
                  onChange={(e) => setManualStore({ ...manualStore, instagram: e.target.value })}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Site Oficial</label>
                <input
                  type="url"
                  placeholder="https://www.sanguelatino.com.br"
                  value={manualStore.website}
                  onChange={(e) => setManualStore({ ...manualStore, website: e.target.value })}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Link Google Maps</label>
                <input
                  type="url"
                  placeholder="https://maps.google.com/..."
                  value={manualStore.googleMapsUrl}
                  onChange={(e) => setManualStore({ ...manualStore, googleMapsUrl: e.target.value })}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">WhatsApp da Loja</label>
                <input
                  type="text"
                  placeholder="(71) 99999-8888"
                  value={manualStore.whatsApp}
                  onChange={(e) => setManualStore({ ...manualStore, whatsApp: e.target.value })}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-2xl shadow-lg mt-4 active:scale-95 transition-all"
              >
                Salvar Loja e Selecionar
              </button>
            </form>
          </div>
        )}

        {/* SCREEN 4: Filtros e Mecanismo de Busca (Search Filters) */}
        {screen === 'search_form' && (
          <div className="flex-1 flex flex-col">
            <Header title="Filtros Obrigatórios" subtitle="Defina as regras do Look" showBack onBack={() => setScreen('store_selection')} />
            <main className="flex-1 p-5 space-y-5 overflow-y-auto">

              <div className="bg-slate-100 dark:bg-slate-800/60 p-4 rounded-2xl space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Lojas Selecionadas ({selectedStores.length})</p>
                <p className="text-xs font-bold text-pink-600">
                  {selectedStores.map((s) => s.name).join(', ')}
                </p>
              </div>

              {/* Event Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Ocasião / Evento</label>
                <select
                  value={filters.event}
                  onChange={(e) => setFilters({ ...filters, event: e.target.value })}
                  className="w-full p-3.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none font-medium"
                >
                  <option>Evento diurno</option>
                  <option>Evento noturno</option>
                  <option>Trabalho / Formal</option>
                  <option>Casual</option>
                </select>
              </div>

              {/* Garment / Bottom type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Tipo de Peça de Baixo</label>
                <select
                  value={filters.preferredBottom}
                  onChange={(e) => setFilters({ ...filters, preferredBottom: e.target.value as any, garmentType: e.target.options[e.target.selectedIndex].text })}
                  className="w-full p-3.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none font-medium"
                >
                  <option value="midiSkirt">Saia midi ou longa (Obrigatório)</option>
                  <option value="longSkirt">Apenas Saia Longa</option>
                  <option value="any">Qualquer saia</option>
                </select>
              </div>

              {/* Mandatory Sleeves Toggle */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Parte Superior com Mangas</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Elimina regatas, alças, tomara que caia, frente única e sem manga.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFilters({ ...filters, requiresSleeves: !filters.requiresSleeves })}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${filters.requiresSleeves ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${filters.requiresSleeves ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              {/* Hot Weather Toggle */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Foco em Clima Quente</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Prioriza tecidos leves (algodão, linho, viscose).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFilters({ ...filters, hotWeather: !filters.hotWeather })}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${filters.hotWeather ? 'bg-pink-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${filters.hotWeather ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              {/* Style Preference */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Estilo Preferido</label>
                <input
                  type="text"
                  value={filters.stylePreference}
                  onChange={(e) => setFilters({ ...filters, stylePreference: e.target.value })}
                  placeholder="Ex: Elegante e atemporal"
                  className="w-full p-3.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none font-medium"
                />
              </div>

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                onClick={handleRunRealSearch}
                className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Search size={20} />
                <span>Iniciar Pesquisa Real de Peças</span>
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 5: Processando Pesquisa Real */}
        {screen === 'search_progress' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-4 border-pink-200 border-t-pink-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-pink-600">
                <Sparkles size={28} />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pesquisando Fontes Reais...</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-xs leading-relaxed">
                Consultando sites oficiais, páginas públicas indexadas e mapas das {selectedStores.length} lojas escolhidas.
              </p>
            </div>
            <div className="p-4 bg-pink-50 dark:bg-pink-950/30 rounded-2xl border border-pink-200 dark:border-pink-900/40 text-xs text-pink-900 dark:text-pink-200 font-medium">
              Zero Dados Simulados: Apenas roupas e preços com origem real na internet serão exibidos.
            </div>
          </div>
        )}

        {/* SCREEN 6: Resultados Reais & Looks */}
        {screen === 'results' && (
          <div className="flex-1 flex flex-col">
            <Header title="Resultados Reais" subtitle="Looks gerados com roupas reais" showBack onBack={() => setScreen('search_form')} />
            <main className="flex-1 p-5 space-y-6 overflow-y-auto">

              {/* Summary Header */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl space-y-2">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-emerald-400" />
                  Encontramos {foundProducts.length} peças reais em {metrics.storesWithResultsCount} lojas.
                </h2>
                <p className="text-xs text-slate-300">
                  Selecionamos as que mais combinam com você.
                </p>
              </div>

              {/* Metrics Card */}
              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl space-y-3">
                <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
                  <h3 className="text-xs font-bold uppercase text-slate-500">Métricas de Viabilidade do Teste</h3>
                  <button
                    onClick={() => setScreen('diagnostic')}
                    className="text-[10px] font-bold text-pink-600 hover:underline"
                  >
                    Ver Diagnóstico Detalhado →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Lojas pesquisadas</span>
                    <span className="text-sm font-bold">{metrics.storesSearchedCount} lojas</span>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Lojas com resultado</span>
                    <span className="text-sm font-bold text-emerald-600">{metrics.storesWithResultsCount} lojas</span>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Peças reais encontradas</span>
                    <span className="text-sm font-bold">{metrics.productsFoundCount} peças</span>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold block">Aprovadas no filtro</span>
                    <span className="text-sm font-bold text-pink-600">{metrics.productsPassedFilterCount} peças</span>
                  </div>
                </div>
              </div>

              {/* ZERO RESULTS / INSUFFICIENT RESULTS WARNING */}
              {generatedLooks.length === 0 && (
                <div className="bg-amber-50 dark:bg-amber-950/30 p-5 rounded-2xl border-2 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 space-y-3 text-center">
                  <ShieldAlert size={36} className="mx-auto text-amber-600" />
                  <h3 className="font-bold text-base">Não encontramos peças suficientes nas lojas selecionadas.</h3>
                  <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                    Nenhum dado simulado foi inserido. Para encontrar opções reais, tente ajustar os parâmetros abaixo:
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <button 
                      onClick={() => setScreen('store_selection')}
                      className="py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-700"
                    >
                      Selecionar ou Adicionar Outra Loja
                    </button>
                    <button
                      onClick={() => setScreen('search_form')}
                      className="py-2.5 bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 font-bold text-xs rounded-xl"
                    >
                      Alterar Filtros / Requisitos
                    </button>
                  </div>
                </div>
              )}

              {/* GENERATED LOOKS */}
              {generatedLooks.length > 0 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <Sparkles size={18} className="text-pink-600" />
                    Looks Recomendados ({generatedLooks.length})
                  </h3>

                  {generatedLooks.map((look) => {
                    const matchScore = VirtualTryOnService.calculateProfileMatchScore(userProfile, look);
                    return (
                      <div key={look.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-pink-600 to-rose-600 p-4 text-white flex justify-between items-center">
                          <div>
                            <h4 className="font-bold text-sm">{look.title}</h4>
                            <p className="text-[10px] text-pink-100">{look.description}</p>
                          </div>
                          <span className="bg-white/20 text-white font-bold text-xs px-2.5 py-1 rounded-full backdrop-blur-md">
                            {matchScore}% Harmonia
                          </span>
                        </div>

                        <div className="p-4 space-y-4">
                          {look.items.map((item, i) => (
                            <div key={i} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                              {item.product.imageUrl ? (
                                <img
                                  src={item.product.imageUrl}
                                  alt={item.product.name}
                                  className="w-20 h-24 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                                />
                              ) : (
                                <div className="w-20 h-24 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-slate-400">
                                  <Shirt size={24} />
                                </div>
                              )}
                              <div className="flex-1 flex flex-col justify-between">
                                <div>
                                  <div className="flex justify-between items-start">
                                    <span className="text-[9px] font-bold text-pink-600 uppercase tracking-widest">{item.role}</span>
                                    <span className="text-[9px] bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-bold">
                                      {item.product.sourceType}
                                    </span>
                                  </div>
                                  <h5 className="text-xs font-bold text-slate-900 dark:text-white mt-1 leading-snug">
                                    {item.product.name}
                                  </h5>
                                  <p className="text-[10px] text-slate-500 font-bold mt-0.5">{item.product.storeName}</p>
                                  <p className="text-xs font-bold text-pink-600 mt-1">
                                    {item.product.price || 'Não informado'}
                                  </p>
                                </div>

                                {/* Metadata verification & link */}
                                <div className="mt-2 space-y-1">
                                  <div className="text-[9px] text-slate-400">
                                    <span>Composição: {item.product.fabric || 'Não informada pela loja.'}</span> • <span>Consultado em: {item.product.consultedAt}</span>
                                  </div>
                                  <div className="text-[9px] text-amber-600 dark:text-amber-400 font-medium">
                                    * Confirme disponibilidade diretamente com a loja. Peça encontrada na loja.
                                  </div>
                                  <a
                                    href={item.product.productUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-pink-600 hover:underline pt-1"
                                  >
                                    <span>Ver produto no site original</span>
                                    <ExternalLink size={12} />
                                  </a>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex gap-2">
              <button
                onClick={() => setScreen('diagnostic')}
                className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
              >
                <HelpCircle size={16} />
                <span>Modo Diagnóstico</span>
              </button>
              <button
                onClick={() => setScreen('store_selection')}
                className="flex-1 py-3 bg-pink-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1"
              >
                <RefreshCw size={16} />
                <span>Refazer Busca</span>
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 7: MODO DIAGNÓSTICO (Ver como a pesquisa foi feita) */}
        {screen === 'diagnostic' && (
          <div className="flex-1 flex flex-col">
            <Header title="Modo Diagnóstico" subtitle="Ver como a pesquisa foi executada" showBack onBack={() => setScreen('results')} />
            <main className="flex-1 p-5 space-y-4 overflow-y-auto">

              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl text-xs space-y-1">
                <p className="font-bold text-slate-800 dark:text-slate-200">Relatório Transparente de Fontes</p>
                <p className="text-slate-500">
                  Abaixo você vê exatamente quais fontes públicas puderam ser acessadas automaticamente e quais tiveram limitações técnicas (CORS / Autenticação).
                </p>
              </div>

              <div className="space-y-3">
                {diagnostics.map((diag) => (
                  <div key={diag.storeId} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{diag.storeName}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        diag.siteProductsFound > 0 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                      }`}>
                        {diag.siteProductsFound > 0 ? `${diag.siteProductsFound} produtos` : 'Zero resultados'}
                      </span>
                    </div>

                    {/* Site source status */}
                    <div className="flex items-start gap-2 text-xs">
                      {diag.siteProductsFound > 0 ? (
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold">Site oficial: </span>
                        <span className="text-slate-600 dark:text-slate-400">{diag.siteStatusMessage}</span>
                      </div>
                    </div>

                    {/* Instagram source status */}
                    <div className="flex items-start gap-2 text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                      <XCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Instagram: </span>
                        <span className="text-slate-600 dark:text-slate-400">{diag.instagramStatusMessage}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                onClick={() => setScreen('results')}
                className="w-full py-4 bg-pink-600 text-white font-bold rounded-2xl shadow-lg"
              >
                Voltar aos Resultados
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 8: Configurar Integrações / Chaves de API */}
        {screen === 'api_config' && (
          <div className="flex-1 flex flex-col">
            <Header title="Configurar Integrações" subtitle="Gerenciar Chaves de API Reais" showBack onBack={() => setScreen('try_on_setup')} />
            <main className="flex-1 p-5 space-y-5 overflow-y-auto">

              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl text-xs space-y-1">
                <p className="font-bold text-slate-800 dark:text-slate-200">Sem Simulação de Chaves</p>
                <p className="text-slate-500">
                  O protótipo utiliza serviços gratuitos (Open-Meteo, OpenStreetMap). Insira chaves do Google Places ou Custom Search se desejar expandir os limites.
                </p>
              </div>

              {/* Status List */}
              <div className="space-y-3">

                {/* Weather status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">Open-Meteo Weather API</h4>
                    <p className="text-[10px] text-slate-500">Gratuito sem backend</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-full flex items-center gap-1">
                    🟢 Funcionando
                  </span>
                </div>

                {/* Google Places status */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm">Google Places API</h4>
                      <p className="text-[10px] text-slate-500">Busca avançada de lojas</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      apiKeys.googlePlacesKey ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'
                    }`}>
                      {apiKeys.googlePlacesKey ? '🟢 Configurado' : '🟡 Usando Fallback Grátis (OSM)'}
                    </span>
                  </div>
                  <input
                    type="password"
                    placeholder="Cole sua Google Places API Key"
                    value={apiKeys.googlePlacesKey || ''}
                    onChange={(e) => setApiKeys({ ...apiKeys, googlePlacesKey: e.target.value })}
                    className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  />
                </div>

                {/* Google Custom Search */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm">Google Custom Search API</h4>
                      <p className="text-[10px] text-slate-500">Indexação direta de e-commerces</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                      apiKeys.customSearchKey ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'
                    }`}>
                      {apiKeys.customSearchKey ? '🟢 Configurado' : '🟡 Usando Mapeamento Real Direto'}
                    </span>
                  </div>
                  <input
                    type="password"
                    placeholder="Custom Search API Key"
                    value={apiKeys.customSearchKey || ''}
                    onChange={(e) => setApiKeys({ ...apiKeys, customSearchKey: e.target.value })}
                    className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none mb-2"
                  />
                  <input
                    type="text"
                    placeholder="Search Engine ID (CX)"
                    value={apiKeys.customSearchEngineId || ''}
                    onChange={(e) => setApiKeys({ ...apiKeys, customSearchEngineId: e.target.value })}
                    className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs outline-none"
                  />
                </div>

              </div>

            </main>
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <button
                onClick={() => setScreen('try_on_setup')}
                className="w-full py-4 bg-pink-600 text-white font-bold rounded-2xl shadow-lg"
              >
                Salvar Configurações
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
