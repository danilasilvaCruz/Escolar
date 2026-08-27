export class StoreWebsiteSearchService {
  static async searchStoreWebsite(websiteUrl?: string, queryKeyword: string = 'saia'): Promise<{
    accessible: boolean;
    statusMessage: string;
    rawHtmlSnippet?: string;
  }> {
    if (!websiteUrl || !websiteUrl.trim()) {
      return {
        accessible: false,
        statusMessage: 'Website oficial não informado'
      };
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch(websiteUrl, {
        method: 'GET',
        signal: controller.signal,
        mode: 'cors'
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const text = await response.text();
        return {
          accessible: true,
          statusMessage: 'Página pública acessada com sucesso',
          rawHtmlSnippet: text
        };
      } else {
        return {
          accessible: false,
          statusMessage: `Erro ao acessar site (${response.status})`
        };
      }
    } catch (error: any) {
      return {
        accessible: false,
        statusMessage: 'Acesso automático direto limitado por CORS / Política do navegador'
      };
    }
  }
}
