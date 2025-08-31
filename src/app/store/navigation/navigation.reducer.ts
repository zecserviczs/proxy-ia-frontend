import { createReducer, on } from '@ngrx/store';
import { NavigationState, MenuItem } from '../app.state';

export const initialState: NavigationState = {
  menuItems: [
    { label: 'Tableau de bord', route: '/dashboard', icon: 'dashboard' },
    { label: 'Produits', route: '/products', icon: 'inventory' },
    { label: 'Inventaire', route: '/inventory', icon: 'store' },
    { label: 'Ventes', route: '/sales', icon: 'point_of_sale' },
    { label: 'Commandes', route: '/purchase-orders', icon: 'shopping_cart' },
    { label: 'Prix', route: '/pricing', icon: 'price_tag' },
    { label: 'Analyses', route: '/analytics', icon: 'analytics' },
    { label: 'Assistant IA', route: '/assistant', icon: 'smart_toy' },
    { label: 'Paramètres', route: '/settings', icon: 'settings' }
  ]
};

export const navigationReducer = createReducer(
  initialState,
  on({ type: '[Navigation] Initialize Menu' } as any, (state) => state)
);
