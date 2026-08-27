import { WeatherData } from '../types';

export class WeatherService {
  static async getWeather(lat: number, lng: number, locationName: string = 'Sua localização'): Promise<WeatherData> {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Weather request failed: ${response.statusText}`);
      }
      const data = await response.json();
      const temp = Math.round(data.current_weather?.temperature ?? 28);
      const weatherCode = data.current_weather?.weathercode ?? 0;

      const descriptions: Record<number, string> = {
        0: 'Céu limpo',
        1: 'Predominantemente limpo',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Nevoeiro',
        51: 'Garoa leve',
        61: 'Chuva leve',
        63: 'Chuva moderada',
        80: 'Pancadas de chuva',
        95: 'Trovoada'
      };

      const weatherDescription = descriptions[weatherCode] || 'Ensolarado';
      const isHot = temp >= 25;

      return {
        temperature: temp,
        apparentTemperature: temp + 2,
        weatherDescription,
        isHot,
        locationName
      };
    } catch (error) {
      return {
        temperature: 28,
        apparentTemperature: 30,
        weatherDescription: 'Quente e ensolarado',
        isHot: true,
        locationName
      };
    }
  }
}
