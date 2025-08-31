export interface AppState {
  auth: AuthState;
  ui: UIState;
  navigation: NavigationState;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  loading: boolean;
  error: string | null;
}

export interface UIState {
  sidebarCollapsed: boolean;
  assistantVisible: boolean;
  isLoading: boolean;
}

export interface NavigationState {
  menuItems: MenuItem[];
}

export interface MenuItem {
  label: string;
  route: string;
  icon: string;
  children?: MenuItem[];
}







