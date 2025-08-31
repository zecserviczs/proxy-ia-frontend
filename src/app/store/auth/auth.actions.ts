import { createAction, props } from '@ngrx/store';

export const AuthActions = {
  login: createAction('[Auth] Login', props<{ username: string; password: string }>()),
  loginSuccess: createAction('[Auth] Login Success', props<{ user: any }>()),
  loginFailure: createAction('[Auth] Login Failure', props<{ error: string }>()),
  logout: createAction('[Auth] Logout'),
  checkAuth: createAction('[Auth] Check Auth'),
  checkAuthSuccess: createAction('[Auth] Check Auth Success', props<{ user: any }>()),
  checkAuthFailure: createAction('[Auth] Check Auth Failure')
};







