import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';
import { AuthState } from '../app.state';

export const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    isAuthenticated: true,
    user,
    loading: false,
    error: null
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    loading: false,
    error
  })),
  on(AuthActions.logout, (state) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null
  })),
  on(AuthActions.checkAuth, (state) => ({
    ...state,
    loading: true
  })),
  on(AuthActions.checkAuthSuccess, (state, { user }) => ({
    ...state,
    isAuthenticated: true,
    user,
    loading: false
  })),
  on(AuthActions.checkAuthFailure, (state) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    loading: false
  }))
);
