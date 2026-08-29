export class InstagramSourceService {
  static async checkInstagramSource(instagramUrl?: string): Promise<{
    accessible: boolean;
    statusMessage: string;
    itemsFoundCount: number;
  }> {
    if (!instagramUrl || !instagramUrl.trim()) {
      return {
        accessible: false,
        statusMessage: 'Instagram não informado para esta loja.',
        itemsFoundCount: 0
      };
    }

    return {
      accessible: false,
      statusMessage: 'Não foi possível consultar automaticamente esta fonte.',
      itemsFoundCount: 0
    };
  }
}
