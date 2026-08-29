import { UserProfile, SkinTone, Look } from '../types';

export class VirtualTryOnService {
  static getColorPalette(skinTone: SkinTone): { bestColors: string[]; description: string } {
    switch (skinTone) {
      case 'Muito clara':
        return {
          bestColors: ['Azul pastel', 'Rosa quartzo', 'Verde menta', 'Gelo', 'Cinza claro'],
          description: 'Cores suaves e frias destacam sua luminosidade natural.'
        };
      case 'Clara':
        return {
          bestColors: ['Azul marinho', 'Vinho', 'Verde esmeralda', 'Rosa seco', 'Off-white'],
          description: 'Tons contrastantes e elegantes valorizam seu tom de pele.'
        };
      case 'Média':
        return {
          bestColors: ['Terracota', 'Mostarda', 'Verde oliva', 'Marrom', 'Coral'],
          description: 'Tons terrosos e quentes criam um brilho sofisticado.'
        };
      case 'Morena':
        return {
          bestColors: ['Amarelo sol', 'Laranja', 'Verde militar', 'Azul turquesa', 'Branco'],
          description: 'Cores vibrantes e solares ressaltam a pigmentação dourada.'
        };
      case 'Escura':
        return {
          bestColors: ['Amarelo canário', 'Vermelho vivo', 'Azul royal', 'Branco puríssimo', 'Dourado'],
          description: 'Cores intensas e luminosas geram um contraste espetacular.'
        };
      default:
        return {
          bestColors: ['Off-white', 'Bege', 'Terracota', 'Azul'],
          description: 'Tons neutros e elegantes.'
        };
    }
  }

  static calculateProfileMatchScore(userProfile: UserProfile, look: Look): number {
    if (!userProfile.skinTone) return 85;
    const palette = VirtualTryOnService.getColorPalette(userProfile.skinTone);
    let matchCount = 0;

    look.items.forEach((item) => {
      if (item.product.color) {
        const hasColorMatch = palette.bestColors.some((c) =>
          item.product.color?.toLowerCase().includes(c.toLowerCase()) ||
          c.toLowerCase().includes(item.product.color?.toLowerCase() || '')
        );
        if (hasColorMatch) matchCount++;
      }
    });

    return Math.min(99, 85 + matchCount * 5);
  }
}
