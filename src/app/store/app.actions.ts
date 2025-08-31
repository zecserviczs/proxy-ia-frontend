import { createAction, props } from '@ngrx/store';

// Actions de chargement général
export const setLoading = createAction(
  '[App] Set Loading',
  props<{ isLoading: boolean }>()
);

export const setError = createAction(
  '[App] Set Error',
  props<{ error: string }>()
);

export const clearError = createAction(
  '[App] Clear Error'
);

// Actions d'authentification
export const login = createAction(
  '[Auth] Login',
  props<{ user: any }>()
);

export const logout = createAction(
  '[Auth] Logout'
);

// Actions des produits
export const loadProducts = createAction(
  '[Products] Load Products'
);

export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: any[] }>()
);

export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);

export const createProduct = createAction(
  '[Products] Create Product',
  props<{ product: any }>()
);

export const createProductSuccess = createAction(
  '[Products] Create Product Success',
  props<{ product: any }>()
);

export const createProductFailure = createAction(
  '[Products] Create Product Failure',
  props<{ error: string }>()
);

export const updateProduct = createAction(
  '[Products] Update Product',
  props<{ id: string; product: any }>()
);

export const updateProductSuccess = createAction(
  '[Products] Update Product Success',
  props<{ product: any }>()
);

export const updateProductFailure = createAction(
  '[Products] Update Product Failure',
  props<{ error: string }>()
);

export const deleteProduct = createAction(
  '[Products] Delete Product',
  props<{ id: string }>()
);

export const deleteProductSuccess = createAction(
  '[Products] Delete Product Success',
  props<{ id: string }>()
);

export const deleteProductFailure = createAction(
  '[Products] Delete Product Failure',
  props<{ error: string }>()
);

// Actions de l'inventaire
export const loadInventory = createAction(
  '[Inventory] Load Inventory'
);

export const loadInventorySuccess = createAction(
  '[Inventory] Load Inventory Success',
  props<{ inventory: any[] }>()
);

export const loadInventoryFailure = createAction(
  '[Inventory] Load Inventory Failure',
  props<{ error: string }>()
);

export const updateInventoryItem = createAction(
  '[Inventory] Update Inventory Item',
  props<{ id: string; quantity: number }>()
);

export const updateInventoryItemSuccess = createAction(
  '[Inventory] Update Inventory Item Success',
  props<{ item: any }>()
);

export const updateInventoryItemFailure = createAction(
  '[Inventory] Update Inventory Item Failure',
  props<{ error: string }>()
);

// Actions des ventes
export const loadSales = createAction(
  '[Sales] Load Sales'
);

export const loadSalesSuccess = createAction(
  '[Sales] Load Sales Success',
  props<{ sales: any[] }>()
);

export const loadSalesFailure = createAction(
  '[Sales] Load Sales Failure',
  props<{ error: string }>()
);

export const createSale = createAction(
  '[Sales] Create Sale',
  props<{ sale: any }>()
);

export const createSaleSuccess = createAction(
  '[Sales] Create Sale Success',
  props<{ sale: any }>()
);

export const createSaleFailure = createAction(
  '[Sales] Create Sale Failure',
  props<{ error: string }>()
);

// Actions des commandes
export const loadOrders = createAction(
  '[Orders] Load Orders'
);

export const loadOrdersSuccess = createAction(
  '[Orders] Load Orders Success',
  props<{ orders: any[] }>()
);

export const loadOrdersFailure = createAction(
  '[Orders] Load Orders Failure',
  props<{ error: string }>()
);

export const updateOrderStatus = createAction(
  '[Orders] Update Order Status',
  props<{ id: string; status: string }>()
);

export const updateOrderStatusSuccess = createAction(
  '[Orders] Update Order Status Success',
  props<{ order: any }>()
);

export const updateOrderStatusFailure = createAction(
  '[Orders] Update Order Status Failure',
  props<{ error: string }>()
);

// Actions des analytics
export const loadAnalytics = createAction(
  '[Analytics] Load Analytics'
);

export const loadAnalyticsSuccess = createAction(
  '[Analytics] Load Analytics Success',
  props<{ analytics: any }>()
);

export const loadAnalyticsFailure = createAction(
  '[Analytics] Load Analytics Failure',
  props<{ error: string }>()
);

export const generateReport = createAction(
  '[Analytics] Generate Report',
  props<{ reportType: string; dateRange: any }>()
);

export const generateReportSuccess = createAction(
  '[Analytics] Generate Report Success',
  props<{ report: any }>()
);

export const generateReportFailure = createAction(
  '[Analytics] Generate Report Failure',
  props<{ error: string }>()
);

// Actions de l'IA
export const loadAIStatus = createAction(
  '[AI] Load AI Status'
);

export const loadAIStatusSuccess = createAction(
  '[AI] Load AI Status Success',
  props<{ aiStatus: any }>()
);

export const loadAIStatusFailure = createAction(
  '[AI] Load AI Status Failure',
  props<{ error: string }>()
);

export const loadPredictions = createAction(
  '[AI] Load Predictions'
);

export const loadPredictionsSuccess = createAction(
  '[AI] Load Predictions Success',
  props<{ predictions: any[] }>()
);

export const loadPredictionsFailure = createAction(
  '[AI] Load Predictions Failure',
  props<{ error: string }>()
);

export const generatePrediction = createAction(
  '[AI] Generate Prediction',
  props<{ predictionType: string; parameters: any }>()
);

export const generatePredictionSuccess = createAction(
  '[AI] Generate Prediction Success',
  props<{ prediction: any }>()
);

export const generatePredictionFailure = createAction(
  '[AI] Generate Prediction Failure',
  props<{ error: string }>()
);

export const trainAIModel = createAction(
  '[AI] Train AI Model',
  props<{ modelType: string; data: any }>()
);

export const trainAIModelSuccess = createAction(
  '[AI] Train AI Model Success',
  props<{ model: any }>()
);

export const trainAIModelFailure = createAction(
  '[AI] Train AI Model Failure',
  props<{ error: string }>()
);

// Actions des notifications
export const loadNotifications = createAction(
  '[Notifications] Load Notifications'
);

export const loadNotificationsSuccess = createAction(
  '[Notifications] Load Notifications Success',
  props<{ notifications: any[] }>()
);

export const loadNotificationsFailure = createAction(
  '[Notifications] Load Notifications Failure',
  props<{ error: string }>()
);

export const markNotificationAsRead = createAction(
  '[Notifications] Mark Notification As Read',
  props<{ notificationId: string }>()
);

export const markAllNotificationsAsRead = createAction(
  '[Notifications] Mark All Notifications As Read'
);

export const createNotification = createAction(
  '[Notifications] Create Notification',
  props<{ notification: any }>()
);

export const createNotificationSuccess = createAction(
  '[Notifications] Create Notification Success',
  props<{ notification: any }>()
);

export const createNotificationFailure = createAction(
  '[Notifications] Create Notification Failure',
  props<{ error: string }>()
);

// Actions des paramètres
export const loadSettings = createAction(
  '[Settings] Load Settings'
);

export const loadSettingsSuccess = createAction(
  '[Settings] Load Settings Success',
  props<{ settings: any }>()
);

export const loadSettingsFailure = createAction(
  '[Settings] Load Settings Failure',
  props<{ error: string }>()
);

export const updateSetting = createAction(
  '[Settings] Update Setting',
  props<{ key: string; value: any }>()
);

export const updateTheme = createAction(
  '[Settings] Update Theme',
  props<{ theme: 'light' | 'dark' | 'auto' }>()
);

export const updateLanguage = createAction(
  '[Settings] Update Language',
  props<{ language: string }>()
);

export const saveSettings = createAction(
  '[Settings] Save Settings',
  props<{ settings: any }>()
);

export const saveSettingsSuccess = createAction(
  '[Settings] Save Settings Success'
);

export const saveSettingsFailure = createAction(
  '[Settings] Save Settings Failure',
  props<{ error: string }>()
);

// Actions de navigation
export const navigateTo = createAction(
  '[Navigation] Navigate To',
  props<{ route: string }>()
);

export const setCurrentRoute = createAction(
  '[Navigation] Set Current Route',
  props<{ route: string }>()
);

// Actions de l'interface utilisateur
export const toggleSidebar = createAction(
  '[UI] Toggle Sidebar'
);

export const setSidebarOpen = createAction(
  '[UI] Set Sidebar Open',
  props<{ isOpen: boolean }>()
);

export const showLoadingSpinner = createAction(
  '[UI] Show Loading Spinner'
);

export const hideLoadingSpinner = createAction(
  '[UI] Hide Loading Spinner'
);

export const showSnackbar = createAction(
  '[UI] Show Snackbar',
  props<{ message: string; action?: string; duration?: number }>()
);

export const hideSnackbar = createAction(
  '[UI] Hide Snackbar'
);

// Actions de synchronisation
export const syncData = createAction(
  '[Sync] Sync Data'
);

export const syncDataSuccess = createAction(
  '[Sync] Sync Data Success'
);

export const syncDataFailure = createAction(
  '[Sync] Sync Data Failure',
  props<{ error: string }>()
);

export const setOfflineMode = createAction(
  '[Sync] Set Offline Mode',
  props<{ isOffline: boolean }>()
);
