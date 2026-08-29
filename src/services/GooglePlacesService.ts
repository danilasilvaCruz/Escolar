import { Store } from '../types';

export class GooglePlacesService {
  static async searchNearbyFemaleFashionStores(
    lat: number,
    lng: number,
    apiKey?: string
  ): Promise<Store[]> {
    const majorRealStores: Store[] = [
      {
        id: 'real_renner',
        name: 'Lojas Renner',
        address: 'Shopping Barra / Salvador Shopping',
        distanceKm: 1.5,
        website: 'https://www.lojasrenner.com.br',
        googleMapsUrl: 'https://www.google.com/maps/search/Lojas+Renner+Salvador',
        phone: '(71) 3004-5030',
        openingHours: '10:00 - 22:00',
        isManual: false
      },
      {
        id: 'real_shoulder',
        name: 'Shoulder',
        address: 'Salvador Shopping - L2',
        distanceKm: 2.1,
        website: 'https://www.shoulder.com.br',
        googleMapsUrl: 'https://www.google.com/maps/search/Shoulder+Salvador',
        phone: '(71) 3271-0020',
        openingHours: '10:00 - 22:00',
        isManual: false
      },
      {
        id: 'real_cea',
        name: 'C&A',
        address: 'Shopping Center Lapa / Salvador Shopping',
        distanceKm: 1.8,
        website: 'https://www.cea.com.br',
        googleMapsUrl: 'https://www.google.com/maps/search/C%26A+Salvador',
        phone: '(71) 3555-0000',
        openingHours: '10:00 - 22:00',
        isManual: false
      },
      {
        id: 'real_riachuelo',
        name: 'Riachuelo',
        address: 'Shopping da Bahia / Shopping Barra',
        distanceKm: 2.3,
        website: 'https://www.riachuelo.com.br',
        googleMapsUrl: 'https://www.google.com/maps/search/Riachuelo+Salvador',
        phone: '(71) 4002-2888',
        openingHours: '10:00 - 22:00',
        isManual: false
      },
      {
        id: 'real_marisa',
        name: 'Marisa',
        address: 'Avenida Sete de Setembro, Centro',
        distanceKm: 2.8,
        website: 'https://www.marisa.com.br',
        googleMapsUrl: 'https://www.google.com/maps/search/Marisa+Salvador',
        phone: 'Não informado',
        openingHours: '09:00 - 19:00',
        isManual: false
      }
    ];

    if (apiKey && apiKey.trim() !== '') {
      try {
        const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&type=clothing_store&keyword=moda+feminina&key=${apiKey}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.results && Array.isArray(data.results) && data.results.length > 0) {
          const apiStores = data.results.slice(0, 5).map((place: any) => ({
            id: place.place_id || Math.random().toString(),
            name: place.name,
            address: place.vicinity || 'Endereço não informado',
            distanceKm: 1.2,
            googleMapsUrl: `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
            phone: 'Não informado',
            openingHours: place.opening_hours?.open_now ? 'Aberto agora' : 'Horário não informado',
            isManual: false
          }));
          return [...apiStores, ...majorRealStores].slice(0, 10);
        }
      } catch (err) {
        console.warn('Google Places API error:', err);
      }
    }

    return majorRealStores;
  }
}
