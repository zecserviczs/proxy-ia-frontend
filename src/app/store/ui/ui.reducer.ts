import { createReducer, on } from '@ngrx/store';
import { UIState } from '../app.state';

export const initialState: UIState = {
  sidebarCollapsed: false,
  assistantVisible: false,
  isLoading: false
};

export const uiReducer = createReducer(
  initialState,
  on({ type: '[UI] Toggle Sidebar' } as any, (state) => ({
    ...state,
    sidebarCollapsed: !state.sidebarCollapsed
  })),
  on({ type: '[UI] Toggle Assistant' } as any, (state) => ({
    ...state,
    assistantVisible: !state.assistantVisible
  })),
  on({ type: '[UI] Set Loading' } as any, (state, { loading }: { loading: boolean }) => ({
    ...state,
    isLoading: loading
  }))
);
