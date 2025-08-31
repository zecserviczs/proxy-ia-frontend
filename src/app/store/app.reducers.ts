import { createReducer, on } from '@ngrx/store';
import * as AppActions from './app.actions';

export interface AppState {
  // État de l'application
  isLoading: boolean;
  error: string | null;
  
  // État de l'authentification
  isAuthenticated: boolean;
  user: any | null;
  
  // État des données
  products: any[];
  inventory: any[];
  sales: any[];
  orders: any[];
  analytics: any;
  
  // État de l'IA
  aiStatus: any;
  predictions: any[];
  
  // État des notifications
  notifications: any[];
  unreadCount: number;
  
  // État des paramètres
  settings: any;
  theme: 'light' | 'dark' | 'auto';
  language: string;
}

export const initialState: AppState = {
  isLoading: false,
  error: null,
  isAuthenticated: false,
  user: null,
  products: [],
  inventory: [],
  sales: [],
  orders: [],
  analytics: null,
  aiStatus: null,
  predictions: [],
  notifications: [],
  unreadCount: 0,
  settings: {},
  theme: 'auto',
  language: 'fr'
};

export const appReducers = createReducer(
  initialState,
  
  // Actions de chargement
  on(AppActions.setLoading, (state, { isLoading }) => ({
    ...state,
    isLoading
  })),
  
  on(AppActions.setError, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  on(AppActions.clearError, (state) => ({
    ...state,
    error: null
  })),
  
  // Actions d'authentification
  on(AppActions.login, (state, { user }) => ({
    ...state,
    isAuthenticated: true,
    user,
    error: null
  })),
  
  on(AppActions.logout, (state) => ({
    ...state,
    isAuthenticated: false,
    user: null
  })),
  
  // Actions des produits
  on(AppActions.loadProducts, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    products,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions de l'inventaire
  on(AppActions.loadInventory, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadInventorySuccess, (state, { inventory }) => ({
    ...state,
    inventory,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadInventoryFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions des ventes
  on(AppActions.loadSales, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadSalesSuccess, (state, { sales }) => ({
    ...state,
    sales,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadSalesFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions des commandes
  on(AppActions.loadOrders, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions des analytics
  on(AppActions.loadAnalytics, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadAnalyticsSuccess, (state, { analytics }) => ({
    ...state,
    analytics,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadAnalyticsFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions de l'IA
  on(AppActions.loadAIStatus, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadAIStatusSuccess, (state, { aiStatus }) => ({
    ...state,
    aiStatus,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadAIStatusFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  on(AppActions.loadPredictions, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadPredictionsSuccess, (state, { predictions }) => ({
    ...state,
    predictions,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadPredictionsFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  // Actions des notifications
  on(AppActions.loadNotifications, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadNotificationsSuccess, (state, { notifications }) => ({
    ...state,
    notifications,
    unreadCount: notifications.filter((n: any) => !n.read).length,
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadNotificationsFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  on(AppActions.markNotificationAsRead, (state, { notificationId }) => ({
    ...state,
    notifications: state.notifications.map((n: any) =>
      n.id === notificationId ? { ...n, read: true } : n
    ),
    unreadCount: Math.max(0, state.unreadCount - 1)
  })),
  
  on(AppActions.markAllNotificationsAsRead, (state) => ({
    ...state,
    notifications: state.notifications.map((n: any) => ({ ...n, read: true })),
    unreadCount: 0
  })),
  
  // Actions des paramètres
  on(AppActions.loadSettings, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  
  on(AppActions.loadSettingsSuccess, (state, { settings }) => ({
    ...state,
    settings,
    theme: settings.theme || 'auto',
    language: settings.language || 'fr',
    isLoading: false,
    error: null
  })),
  
  on(AppActions.loadSettingsFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),
  
  on(AppActions.updateSetting, (state, { key, value }) => ({
    ...state,
    settings: {
      ...state.settings,
      [key]: value
    }
  })),
  
  on(AppActions.updateTheme, (state, { theme }) => ({
    ...state,
    theme
  })),
  
  on(AppActions.updateLanguage, (state, { language }) => ({
    ...state,
    language
  }))
);







