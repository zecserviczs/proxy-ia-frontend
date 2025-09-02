import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

interface NavigationItem {
  label: string;
  icon: string;
  route: string;
  description: string;
}

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule
  ],
  template: `
    <mat-sidenav-container class="navigation-container">
      <mat-sidenav #sidenav mode="side" opened="true" class="navigation-sidenav">
        <div class="navigation-header">
          <h2>Commerce Proxi-IA</h2>
          <p>Tableau de bord</p>
        </div>
        
        <mat-nav-list class="navigation-list">
          <a mat-list-item 
             *ngFor="let item of navigationItems" 
             [routerLink]="item.route"
             routerLinkActive="active"
             class="navigation-item">
            <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
            <div matListItemTitle>{{ item.label }}</div>
            <div matListItemMeta class="navigation-description">{{ item.description }}</div>
          </a>
        </mat-nav-list>
        
        <div class="navigation-footer">
          <button mat-button color="primary" (click)="logout()">
            <mat-icon>logout</mat-icon>
            Déconnexion
          </button>
        </div>
      </mat-sidenav>
      
      <mat-sidenav-content class="navigation-content">
        <mat-toolbar class="navigation-toolbar">
          <button mat-icon-button (click)="sidenav.toggle()" class="menu-button">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="toolbar-title">{{ getCurrentPageTitle() }}</span>
          <span class="spacer"></span>
          <button mat-icon-button class="notification-button">
            <mat-icon>notifications</mat-icon>
          </button>
          <button mat-icon-button class="profile-button">
            <mat-icon>account_circle</mat-icon>
          </button>
        </mat-toolbar>
        
        <div class="page-content">
          <ng-content></ng-content>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .navigation-container {
      height: 100vh;
      width: 100%;
    }
    
    .navigation-sidenav {
      width: 280px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .navigation-header {
      padding: 24px 16px;
      text-align: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .navigation-header h2 {
      margin: 0 0 8px 0;
      font-size: 1.5rem;
      font-weight: 600;
    }
    
    .navigation-header p {
      margin: 0;
      opacity: 0.8;
      font-size: 0.9rem;
    }
    
    .navigation-list {
      padding: 16px 0;
    }
    
    .navigation-item {
      margin: 4px 8px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    
    .navigation-item:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
    
    .navigation-item.active {
      background-color: rgba(255, 255, 255, 0.2);
    }
    
    .navigation-item mat-icon {
      color: white;
      margin-right: 16px;
    }
    
    .navigation-item div[matListItemTitle] {
      color: white;
      font-weight: 500;
    }
    
    .navigation-description {
      color: rgba(255, 255, 255, 0.7) !important;
      font-size: 0.8rem;
      margin-top: 2px;
    }
    
    .navigation-footer {
      position: absolute;
      bottom: 16px;
      left: 16px;
      right: 16px;
    }
    
    .navigation-footer button {
      width: 100%;
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.3);
    }
    
    .navigation-content {
      background-color: #f5f5f5;
    }
    
    .navigation-toolbar {
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    
    .menu-button {
      margin-right: 16px;
    }
    
    .toolbar-title {
      font-size: 1.2rem;
      font-weight: 500;
      color: #333;
    }
    
    .spacer {
      flex: 1 1 auto;
    }
    
    .notification-button,
    .profile-button {
      margin-left: 8px;
    }
    
    .page-content {
      padding: 24px;
      min-height: calc(100vh - 64px);
    }
    
    @media (max-width: 768px) {
      .navigation-sidenav {
        width: 100%;
      }
      
      .navigation-sidenav[opened="false"] {
        width: 0;
      }
    }
  `]
})
export class NavigationComponent {
  navigationItems: NavigationItem[] = [
    {
      label: 'Tableau de bord',
      icon: 'dashboard',
      route: '/dashboard',
      description: 'Vue d\'ensemble des métriques'
    },
    {
      label: 'Produits',
      icon: 'inventory_2',
      route: '/products',
      description: 'Gestion des produits'
    },
    {
      label: 'Inventaire',
      icon: 'warehouse',
      route: '/inventory',
      description: 'Suivi des stocks'
    },
    {
      label: 'Commandes',
      icon: 'shopping_cart',
      route: '/orders',
      description: 'Gestion des commandes'
    },
    {
      label: 'Ventes',
      icon: 'trending_up',
      route: '/sales',
      description: 'Analyse des ventes'
    },
    {
      label: 'Tarification',
      icon: 'attach_money',
      route: '/pricing',
      description: 'Gestion des prix'
    },
    {
      label: 'Analytics',
      icon: 'analytics',
      route: '/analytics',
      description: 'Rapports et analyses'
    },
    {
      label: 'Paramètres',
      icon: 'settings',
      route: '/settings',
      description: 'Configuration'
    }
  ];

  constructor(private router: Router) {}

  getCurrentPageTitle(): string {
    const currentRoute = this.router.url;
    const item = this.navigationItems.find(item => item.route === currentRoute);
    return item ? item.label : 'Commerce Proxi-IA';
  }

  logout(): void {
    // Implémentation de la déconnexion
    console.log('Déconnexion...');
    this.router.navigate(['/login']);
  }
}
