import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatBottomSheetModule, MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

interface NavigationItem {
  icon: string;
  label: string;
  route: string;
  badge?: number;
  color?: string;
}

@Component({
  selector: 'app-mobile-navigation',
  standalone: true,
  imports: [
    CommonModule,
    MatBottomSheetModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <div class="mobile-nav-container">
      <!-- Navigation Bottom Bar -->
      <div class="bottom-nav">
        <div class="nav-item" 
             *ngFor="let item of navigationItems" 
             (click)="navigateTo(item.route)"
             [class.active]="isActiveRoute(item.route)">
          <div class="nav-icon">{{ item.icon }}</div>
          <div class="nav-label">{{ item.label }}</div>
          <div class="nav-badge" *ngIf="item.badge">{{ item.badge }}</div>
        </div>
      </div>

      <!-- Bouton d'Action Flottant -->
      <button mat-fab color="accent" class="fab-action" (click)="openQuickActions()">
        <mat-icon>add</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    .mobile-nav-container {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }

    .bottom-nav {
      display: flex;
      background: white;
      border-top: 1px solid #e0e0e0;
      box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
      padding: 8px 0;
    }

    .nav-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 8px 4px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      border-radius: 8px;
      margin: 0 4px;
    }

    .nav-item:hover {
      background: #f5f5f5;
    }

    .nav-item.active {
      background: #e3f2fd;
      color: #1976d2;
    }

    .nav-icon {
      font-size: 1.5rem;
      margin-bottom: 4px;
    }

    .nav-label {
      font-size: 0.75rem;
      font-weight: 500;
      text-align: center;
      line-height: 1.2;
    }

    .nav-badge {
      position: absolute;
      top: 4px;
      right: 8px;
      background: #f44336;
      color: white;
      border-radius: 50%;
      min-width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      font-weight: 600;
    }

    .fab-action {
      position: absolute;
      bottom: 70px;
      right: 20px;
      z-index: 1001;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }

    @media (max-width: 768px) {
      .bottom-nav {
        padding: 6px 0;
      }
      
      .nav-item {
        padding: 6px 2px;
        margin: 0 2px;
      }
      
      .nav-icon {
        font-size: 1.3rem;
      }
      
      .nav-label {
        font-size: 0.7rem;
      }
      
      .fab-action {
        bottom: 60px;
        right: 16px;
      }
    }
  `]
})
export class MobileNavigationComponent {
  @Input() currentRoute: string = '';

  navigationItems: NavigationItem[] = [
    {
      icon: '🏠',
      label: 'Accueil',
      route: '/dashboard',
      color: '#1976d2'
    },
    {
      icon: '📦',
      label: 'Produits',
      route: '/products',
      color: '#2e7d32'
    },
    {
      icon: '📊',
      label: 'Analytics',
      route: '/analytics',
      color: '#f57c00'
    },
    {
      icon: '⚙️',
      label: 'Paramètres',
      route: '/settings',
      color: '#7b1fa2'
    }
  ];

  constructor(
    private router: Router,
    private bottomSheet: MatBottomSheet
  ) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  isActiveRoute(route: string): boolean {
    return this.currentRoute === route || this.router.url === route;
  }

  openQuickActions() {
    this.bottomSheet.open(QuickActionsSheet);
  }
}

// Composant pour le bottom sheet des actions rapides
@Component({
  selector: 'quick-actions-sheet',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatIconModule
  ],
  template: `
    <div class="quick-actions-sheet">
      <h3>Actions Rapides</h3>
      <mat-list>
        <mat-list-item (click)="navigateTo('/products')">
          <mat-icon matListItemIcon>add</mat-icon>
          <div matListItemTitle>Nouveau Produit</div>
        </mat-list-item>
        
        <mat-list-item (click)="navigateTo('/inventory')">
          <mat-icon matListItemIcon>inventory</mat-icon>
          <div matListItemTitle>Vérifier Stock</div>
        </mat-list-item>
        
        <mat-list-item (click)="navigateTo('/sales')">
          <mat-icon matListItemIcon>point_of_sale</mat-icon>
          <div matListItemTitle>Nouvelle Vente</div>
        </mat-list-item>
        
        <mat-list-item (click)="navigateTo('/orders')">
          <mat-icon matListItemIcon>shopping_cart</mat-icon>
          <div matListItemTitle>Nouvelle Commande</div>
        </mat-list-item>
        
        <mat-list-item (click)="navigateTo('/assistant')">
          <mat-icon matListItemIcon>smart_toy</mat-icon>
          <div matListItemTitle>Assistant IA</div>
        </mat-list-item>
      </mat-list>
    </div>
  `,
  styles: [`
    .quick-actions-sheet {
      padding: 20px;
      max-height: 400px;
      overflow-y: auto;
    }
    
    h3 {
      margin: 0 0 20px 0;
      color: #333;
      font-size: 1.2rem;
      font-weight: 600;
    }
    
    .mat-list-item {
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
    
    .mat-list-item:hover {
      background-color: #f5f5f5;
    }
    
    .mat-list-item mat-icon {
      color: #1976d2;
    }
  `]
})
export class QuickActionsSheet {
  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
