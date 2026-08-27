import { Product, SearchFilters, Look, LookItem } from '../types';

export class RecommendationEngine {
  static filterProducts(products: Product[], filters: SearchFilters): Product[] {
    return products.filter((product) => {
      const nameAndDesc = (product.name + ' ' + (product.description || '') + ' ' + (product.sleeveType || '')).toLowerCase();

      if (filters.requiresSleeves && product.category === 'top') {
        const isSleeveless = /regata|alça|tomara que caia|frente única|sem manga|alcinha/i.test(nameAndDesc);
        if (isSleeveless || product.hasSleeves === false) {
          return false;
        }
      }

      if (filters.preferredBottom && product.category === 'bottom') {
        const isPants = /calça|short|bermuda|jeans/i.test(nameAndDesc);
        const isMini = /minissaia|curta|mini/i.test(nameAndDesc);

        if (isPants || isMini) {
          return false;
        }

        if (filters.preferredBottom === 'midiSkirt') {
          const isMidi = /midi/i.test(nameAndDesc) || product.length === 'Midi';
          const isLong = /longa|longo/i.test(nameAndDesc) || product.length === 'Longa';
          if (!isMidi && !isLong) return false;
        }
      }

      if (filters.hotWeather && product.fabric && product.fabric !== 'Não informado') {
        const isHeavyFabric = /lã|veludo|couro pesado|tweed|tricô grosso/i.test(product.fabric);
        if (isHeavyFabric) {
          return false;
        }
      }

      return true;
    });
  }

  static composeLooks(filteredProducts: Product[]): Look[] {
    const looks: Look[] = [];
    const bottoms = filteredProducts.filter((p) => p.category === 'bottom' || p.category === 'dress');
    const tops = filteredProducts.filter((p) => p.category === 'top');
    const shoes = filteredProducts.filter((p) => p.category === 'shoes');

    if (bottoms.length === 0 && tops.length === 0) {
      return [];
    }

    let lookIndex = 1;

    for (const bItem of bottoms) {
      const matchingTops = tops.length > 0 ? tops : [];

      if (matchingTops.length > 0) {
        for (const tItem of matchingTops) {
          if (looks.length >= 6) break;

          const items: LookItem[] = [
            { role: 'Saia', product: bItem },
            { role: 'Blusa', product: tItem }
          ];

          if (shoes.length > 0) {
            items.push({ role: 'Calçado', product: shoes[(lookIndex - 1) % shoes.length] });
          }

          looks.push({
            id: `look_${lookIndex}`,
            title: `LOOK ${lookIndex} — ${lookIndex === 1 ? 'Melhor escolha' : 'Opção Harmônica'}`,
            description: `Combinação elegante ideal para dia quente e evento diurno.`,
            items
          });

          lookIndex++;
        }
      } else {
        if (looks.length >= 6) break;
        looks.push({
          id: `look_${lookIndex}`,
          title: `LOOK ${lookIndex} — Peça Destaque`,
          description: `Seleção para compor com peças neutras do seu guarda-roupa.`,
          items: [{ role: 'Saia', product: bItem }]
        });
        lookIndex++;
      }
    }

    return looks;
  }
}
