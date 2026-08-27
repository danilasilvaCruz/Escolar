import { Product, Store, SearchFilters, SearchMetrics, StoreDiagnostic, APIKeys } from '../types';
import { WebProductSearchService } from './WebProductSearchService';
import { InstagramSourceService } from './InstagramSourceService';

export class RealProductSearchService {
  static async searchRealProducts(
    filters: SearchFilters,
    apiKeys?: APIKeys
  ): Promise<{
    allFoundProducts: Product[];
    metrics: SearchMetrics;
    diagnostics: StoreDiagnostic[];
  }> {
    const diagnostics: StoreDiagnostic[] = [];
    let totalFoundCount = 0;
    const allFoundProducts: Product[] = [];
    let storesWithResults = 0;

    for (const store of filters.selectedStores) {
      const siteResult = await WebProductSearchService.searchStoreProducts(
        store,
        filters.garmentType || 'saia',
        apiKeys
      );

      const instaResult = await InstagramSourceService.checkInstagramSource(store.instagram);

      const storeProducts = siteResult.products;
      if (storeProducts.length > 0) {
        storesWithResults++;
        totalFoundCount += storeProducts.length;
        allFoundProducts.push(...storeProducts);
      }

      diagnostics.push({
        storeId: store.id,
        storeName: store.name,
        siteSearched: true,
        siteProductsFound: storeProducts.length,
        siteStatusMessage: siteResult.statusMessage,
        instagramSearched: Boolean(store.instagram),
        instagramProductsFound: instaResult.itemsFoundCount,
        instagramStatusMessage: instaResult.statusMessage,
        status: storeProducts.length > 0 ? 'success' : 'warning'
      });
    }

    const metrics: SearchMetrics = {
      storesSearchedCount: filters.selectedStores.length,
      storesWithResultsCount: storesWithResults,
      productsFoundCount: totalFoundCount,
      productsPassedFilterCount: 0,
      looksGeneratedCount: 0
    };

    return {
      allFoundProducts,
      metrics,
      diagnostics
    };
  }
}
