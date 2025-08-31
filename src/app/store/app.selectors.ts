import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './app.reducers';

// Sélecteur principal de l'état
export const selectAppState = createFeatureSelector<AppState>('app');

// Sélecteurs de base
export const selectIsLoading = createSelector(
  selectAppState,
  (state: AppState) => state.isLoading
);

export const selectError = createSelector(
  selectAppState,
  (state: AppState) => state.error
);

export const selectIsAuthenticated = createSelector(
  selectAppState,
  (state: AppState) => state.isAuthenticated
);

export const selectUser = createSelector(
  selectAppState,
  (state: AppState) => state.user
);

// Sélecteurs des produits
export const selectProducts = createSelector(
  selectAppState,
  (state: AppState) => state.products
);

export const selectProductsCount = createSelector(
  selectProducts,
  (products) => products.length
);

export const selectProductById = (id: string) => createSelector(
  selectProducts,
  (products) => products.find(product => product.id === id)
);

export const selectProductsByCategory = (category: string) => createSelector(
  selectProducts,
  (products) => products.filter(product => product.category === category)
);

export const selectLowStockProducts = createSelector(
  selectProducts,
  (products) => products.filter(product => product.stock <= product.minStock)
);

export const selectOutOfStockProducts = createSelector(
  selectProducts,
  (products) => products.filter(product => product.stock === 0)
);

// Sélecteurs de l'inventaire
export const selectInventory = createSelector(
  selectAppState,
  (state: AppState) => state.inventory
);

export const selectInventoryCount = createSelector(
  selectInventory,
  (inventory) => inventory.length
);

export const selectInventoryItemById = (id: string) => createSelector(
  selectInventory,
  (inventory) => inventory.find(item => item.id === id)
);

export const selectLowStockItems = createSelector(
  selectInventory,
  (inventory) => inventory.filter(item => item.quantity <= item.minQuantity)
);

export const selectOutOfStockItems = createSelector(
  selectInventory,
  (inventory) => inventory.filter(item => item.quantity === 0)
);

export const selectTotalInventoryValue = createSelector(
  selectInventory,
  (inventory) => inventory.reduce((total, item) => total + (item.quantity * item.unitPrice), 0)
);

// Sélecteurs des ventes
export const selectSales = createSelector(
  selectAppState,
  (state: AppState) => state.sales
);

export const selectSalesCount = createSelector(
  selectSales,
  (sales) => sales.length
);

export const selectSaleById = (id: string) => createSelector(
  selectSales,
  (sales) => sales.find(sale => sale.id === id)
);

export const selectSalesByDateRange = (startDate: Date, endDate: Date) => createSelector(
  selectSales,
  (sales) => sales.filter(sale => {
    const saleDate = new Date(sale.date);
    return saleDate >= startDate && saleDate <= endDate;
  })
);

export const selectTotalSales = createSelector(
  selectSales,
  (sales) => sales.reduce((total, sale) => total + sale.totalAmount, 0)
);

export const selectAverageOrderValue = createSelector(
  selectSales,
  (sales) => sales.length > 0 ? sales.reduce((total, sale) => total + sale.totalAmount, 0) / sales.length : 0
);

export const selectTopSellingProducts = createSelector(
  selectSales,
  (sales) => {
    const productSales = new Map<string, number>();
    
    sales.forEach(sale => {
      sale.products.forEach((product: any) => {
        const currentSales = productSales.get(product.id) || 0;
        productSales.set(product.id, currentSales + product.quantity);
      });
    });
    
    return Array.from(productSales.entries())
      .map(([id, quantity]) => ({ id, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);
  }
);

// Sélecteurs des commandes
export const selectOrders = createSelector(
  selectAppState,
  (state: AppState) => state.orders
);

export const selectOrdersCount = createSelector(
  selectOrders,
  (orders) => orders.length
);

export const selectOrderById = (id: string) => createSelector(
  selectOrders,
  (orders) => orders.find(order => order.id === id)
);

export const selectOrdersByStatus = (status: string) => createSelector(
  selectOrders,
  (orders) => orders.filter(order => order.status === status)
);

export const selectPendingOrders = createSelector(
  selectOrders,
  (orders) => orders.filter(order => order.status === 'pending')
);

export const selectProcessingOrders = createSelector(
  selectOrders,
  (orders) => orders.filter(order => order.status === 'processing')
);

export const selectCompletedOrders = createSelector(
  selectOrders,
  (orders) => orders.filter(order => order.status === 'completed')
);

export const selectOrdersByCustomer = (customerId: string) => createSelector(
  selectOrders,
  (orders) => orders.filter(order => order.customerId === customerId)
);

// Sélecteurs des analytics
export const selectAnalytics = createSelector(
  selectAppState,
  (state: AppState) => state.analytics
);

export const selectSalesMetrics = createSelector(
  selectAnalytics,
  (analytics) => analytics?.salesMetrics || null
);

export const selectInventoryMetrics = createSelector(
  selectAnalytics,
  (analytics) => analytics?.inventoryMetrics || null
);

export const selectCustomerMetrics = createSelector(
  selectAnalytics,
  (analytics) => analytics?.customerMetrics || null
);

export const selectRevenueTrends = createSelector(
  selectAnalytics,
  (analytics) => analytics?.revenueTrends || []
);

export const selectTopCustomers = createSelector(
  selectAnalytics,
  (analytics) => analytics?.topCustomers || []
);

// Sélecteurs de l'IA
export const selectAIStatus = createSelector(
  selectAppState,
  (state: AppState) => state.aiStatus
);

export const selectIsAIEnabled = createSelector(
  selectAIStatus,
  (aiStatus) => aiStatus?.isEnabled || false
);

export const selectAIModels = createSelector(
  selectAIStatus,
  (aiStatus) => aiStatus?.models || []
);

export const selectAIModelById = (modelId: string) => createSelector(
  selectAIModels,
  (models) => models.find(model => model.id === modelId)
);

export const selectPredictions = createSelector(
  selectAppState,
  (state: AppState) => state.predictions
);

export const selectPredictionsByType = (type: string) => createSelector(
  selectPredictions,
  (predictions) => predictions.filter(prediction => prediction.type === type)
);

export const selectLatestPredictions = createSelector(
  selectPredictions,
  (predictions) => predictions
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10)
);

// Sélecteurs des notifications
export const selectNotifications = createSelector(
  selectAppState,
  (state: AppState) => state.notifications
);

export const selectUnreadNotificationsCount = createSelector(
  selectAppState,
  (state: AppState) => state.unreadCount
);

export const selectUnreadNotifications = createSelector(
  selectNotifications,
  (notifications) => notifications.filter(notification => !notification.read)
);

export const selectNotificationsByType = (type: string) => createSelector(
  selectNotifications,
  (notifications) => notifications.filter(notification => notification.type === type)
);

export const selectHighPriorityNotifications = createSelector(
  selectNotifications,
  (notifications) => notifications.filter(notification => notification.priority === 'high')
);

// Sélecteurs des paramètres
export const selectSettings = createSelector(
  selectAppState,
  (state: AppState) => state.settings
);

export const selectTheme = createSelector(
  selectAppState,
  (state: AppState) => state.theme
);

export const selectLanguage = createSelector(
  selectAppState,
  (state: AppState) => state.language
);

export const selectSettingByKey = (key: string) => createSelector(
  selectSettings,
  (settings) => settings[key]
);

export const selectNotificationSettings = createSelector(
  selectSettings,
  (settings) => settings.notifications || {}
);

export const selectAISettings = createSelector(
  selectSettings,
  (settings) => settings.ai || {}
);

// Sélecteurs composés
export const selectDashboardData = createSelector(
  selectProductsCount,
  selectInventoryCount,
  selectSalesCount,
  selectOrdersCount,
  selectTotalSales,
  selectUnreadNotificationsCount,
  (productsCount, inventoryCount, salesCount, ordersCount, totalSales, unreadCount) => ({
    productsCount,
    inventoryCount,
    salesCount,
    ordersCount,
    totalSales,
    unreadCount
  })
);

export const selectBusinessOverview = createSelector(
  selectTotalSales,
  selectAverageOrderValue,
  selectTopSellingProducts,
  selectLowStockItems,
  selectPendingOrders,
  (totalSales, averageOrderValue, topProducts, lowStockItems, pendingOrders) => ({
    totalSales,
    averageOrderValue,
    topProducts,
    lowStockItems,
    pendingOrders
  })
);

export const selectAIOverview = createSelector(
  selectIsAIEnabled,
  selectAIModels,
  selectLatestPredictions,
  selectAISettings,
  (isEnabled, models, predictions, settings) => ({
    isEnabled,
    modelsCount: models.length,
    predictionsCount: predictions.length,
    settings
  })
);

// Sélecteurs de performance
export const selectIsDataLoading = createSelector(
  selectIsLoading,
  selectProducts,
  selectInventory,
  selectSales,
  selectOrders,
  (isLoading, products, inventory, sales, orders) => 
    isLoading || products.length === 0 || inventory.length === 0 || sales.length === 0 || orders.length === 0
);

export const selectHasData = createSelector(
  selectProducts,
  selectInventory,
  selectSales,
  selectOrders,
  (products, inventory, sales, orders) => 
    products.length > 0 || inventory.length > 0 || sales.length > 0 || orders.length > 0
);
