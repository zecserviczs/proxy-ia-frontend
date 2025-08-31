import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AppState } from './store/app.state';
import { AuthActions } from './store/auth/auth.actions';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { AssistantWidgetComponent } from './components/assistant-widget/assistant-widget.component';
import { NotificationsComponent } from './components/notifications/notifications.component';
import { LoadingOverlayComponent } from './components/loading-overlay/loading-overlay.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    SidebarComponent,
    AssistantWidgetComponent,
    NotificationsComponent,
    LoadingOverlayComponent
  ],
  template: `
    <div class="app-container">
      <!-- Header avec navigation -->
      <app-header
        [isAuthenticated]="(isAuthenticated$ | async) ?? false"
        [user]="currentUser$ | async"
        (logout)="onLogout()">
      </app-header>

      <!-- Sidebar de navigation -->
      <app-sidebar
        [isCollapsed]="(sidebarCollapsed$ | async) ?? false"
        [menuItems]="(menuItems$ | async) ?? []"
        (toggle)="toggleSidebar()">
      </app-sidebar>

      <!-- Contenu principal -->
      <main class="main-content" [class.sidebar-collapsed]="sidebarCollapsed$ | async">
        <router-outlet></router-outlet>
      </main>

      <!-- Assistant IA flottant -->
      <app-assistant-widget
        [isVisible]="(assistantVisible$ | async) ?? false"
        (toggle)="toggleAssistant()">
      </app-assistant-widget>

      <!-- Notifications -->
      <app-notifications></app-notifications>

      <!-- Loading global -->
      <app-loading-overlay
        [isVisible]="(isLoading$ | async) ?? false">
      </app-loading-overlay>
    </div>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  isAuthenticated$!: Observable<boolean>;
  currentUser$!: Observable<any>;
  sidebarCollapsed$!: Observable<boolean>;
  assistantVisible$!: Observable<boolean>;
  isLoading$!: Observable<boolean>;
  menuItems$!: Observable<any[]>;

  constructor(
    private store: Store<AppState>,
    private router: Router
  ) {
    this.initializeObservables();
    this.initializeApp();
  }

  private initializeObservables(): void {
    this.isAuthenticated$ = this.store.select(state => state.auth.isAuthenticated);
    this.currentUser$ = this.store.select(state => state.auth.user);
    this.sidebarCollapsed$ = this.store.select(state => state.ui.sidebarCollapsed);
    this.assistantVisible$ = this.store.select(state => state.ui.assistantVisible);
    this.isLoading$ = this.store.select(state => state.ui.isLoading);
    this.menuItems$ = this.store.select(state => state.navigation.menuItems);
  }

  private initializeApp(): void {
    this.store.dispatch(AuthActions.checkAuth());
    this.store.dispatch({ type: '[Navigation] Initialize Menu' });
  }

  onLogout(): void {
    this.store.dispatch(AuthActions.logout());
    this.router.navigate(['/dashboard']);
  }

  toggleSidebar(): void {
    this.store.dispatch({ type: '[UI] Toggle Sidebar' });
  }

  toggleAssistant(): void {
    this.store.dispatch({ type: '[UI] Toggle Assistant' });
  }
}

