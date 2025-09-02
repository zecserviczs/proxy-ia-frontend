import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  quantity: number;
  minQuantity: number;
  maxQuantity: number;
  location: string;
  category: string;
  lastUpdated: string;
}

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    HttpClientModule,
    RouterModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="container">
      <div class="page-header">
        <h1 class="page-title">📦 Inventaire</h1>
        <p class="page-subtitle">Gestion des stocks en temps réel</p>
      </div>
      
      <!-- Métriques d'inventaire -->
      <div class="metrics-grid">
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📊</div>
            <div class="metric-value">{{ totalItems }}</div>
            <div class="metric-label">Articles Totaux</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">⚠️</div>
            <div class="metric-value">{{ lowStockItems }}</div>
            <div class="metric-label">Stock Faible</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">🚫</div>
            <div class="metric-value">{{ outOfStockItems }}</div>
            <div class="metric-label">Rupture</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">💰</div>
            <div class="metric-value">€{{ totalValue | number:'1.0-0' }}</div>
            <div class="metric-label">Valeur Totale</div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Liste des articles -->
      <mat-card class="inventory-list-card">
        <mat-card-header>
          <mat-card-title>Articles en Stock</mat-card-title>
          <mat-card-subtitle>Gérez votre inventaire</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <ng-container *ngIf="inventoryItems && inventoryItems.length; else empty">
            <div *ngFor="let item of inventoryItems" class="inventory-item">
              <div class="item-info">
                <div class="item-name">{{ item.name }}</div>
                <div class="item-details">
                  <span class="item-sku">SKU: {{ item.sku }}</span>
                  <span class="item-category">{{ item.category }}</span>
                  <span class="item-location">{{ item.location }}</span>
                </div>
              </div>
              
              <div class="item-stock">
                <div class="stock-quantity">
                  <span class="quantity-value">{{ item.quantity }}</span>
                  <span class="quantity-label">en stock</span>
                </div>
                
                <div class="stock-status">
                  <mat-chip 
                    [color]="getStockStatusColor(item.quantity, item.minQuantity)" 
                    selected>
                    {{ getStockStatus(item.quantity, item.minQuantity) }}
                  </mat-chip>
                </div>
                
                <div class="stock-progress">
                  <mat-progress-bar 
                    [value]="getStockPercentage(item.quantity, item.maxQuantity)"
                    [color]="getStockProgressColor(item.quantity, item.minQuantity)">
                  </mat-progress-bar>
                  <div class="progress-labels">
                    <span>Min: {{ item.minQuantity }}</span>
                    <span>Max: {{ item.maxQuantity }}</span>
                  </div>
                </div>
              </div>
              
              <div class="item-actions">
                <button mat-button color="primary" (click)="adjustStock(item)">
                  <mat-icon>edit</mat-icon>
                  Ajuster
                </button>
                <button mat-button color="accent" (click)="viewHistory(item)">
                  <mat-icon>history</mat-icon>
                  Historique
                </button>
              </div>
            </div>
          </ng-container>
          
          <ng-template #empty>
            <div class="empty-state">
              <div class="empty-icon">📦</div>
              <p>Aucun article en inventaire</p>
              <button mat-raised-button color="primary" routerLink="/products">
                <mat-icon>add</mat-icon>
                Ajouter des produits
              </button>
            </div>
          </ng-template>
        </mat-card-content>
      </mat-card>
      </div>
    </app-navigation>
  `,
  styles: [`
    :host {
      display: block;
      padding: 24px;
    }
    
    .page-header {
      text-align: center;
      margin-bottom: 32px;
    }
    
    .page-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
      margin: 0 0 8px 0;
    }
    
    .page-subtitle {
      font-size: 1.1rem;
      color: #666;
      margin: 0;
    }
    
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    
    .metric-card {
      text-align: center;
      transition: transform 0.3s ease;
    }
    
    .metric-card:hover {
      transform: translateY(-4px);
    }
    
    .metric-icon {
      font-size: 3rem;
      margin-bottom: 16px;
    }
    
    .metric-value {
      font-size: 2rem;
      font-weight: 700;
      color: #1976d2;
      margin-bottom: 8px;
    }
    
    .metric-label {
      color: #666;
      font-size: 0.9rem;
    }
    
    .inventory-list-card {
      margin-bottom: 24px;
    }
    
    .inventory-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
      border-bottom: 1px solid #eee;
      transition: background-color 0.3s ease;
    }
    
    .inventory-item:hover {
      background-color: #f8f9fa;
    }
    
    .inventory-item:last-child {
      border-bottom: none;
    }
    
    .item-info {
      flex: 1;
    }
    
    .item-name {
      font-weight: 600;
      font-size: 1.1rem;
      color: #333;
      margin-bottom: 8px;
    }
    
    .item-details {
      display: flex;
      gap: 16px;
      font-size: 0.9rem;
      color: #666;
    }
    
    .item-stock {
      flex: 1;
      max-width: 300px;
    }
    
    .stock-quantity {
      text-align: center;
      margin-bottom: 12px;
    }
    
    .quantity-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1976d2;
      display: block;
    }
    
    .quantity-label {
      font-size: 0.8rem;
      color: #666;
    }
    
    .stock-status {
      text-align: center;
      margin-bottom: 12px;
    }
    
    .stock-progress {
      margin-bottom: 12px;
    }
    
    .progress-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: #666;
      margin-top: 4px;
    }
    
    .item-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .empty-state {
      text-align: center;
      padding: 40px;
    }
    
    .empty-icon {
      font-size: 4rem;
      margin-bottom: 16px;
    }
    
    .empty-state p {
      color: #666;
      margin-bottom: 20px;
    }
    
    @media (max-width: 768px) {
      :host {
        padding: 16px;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      
      .inventory-item {
        flex-direction: column;
        align-items: stretch;
        gap: 16px;
      }
      
      .item-stock {
        max-width: none;
      }
      
      .item-actions {
        flex-direction: row;
        justify-content: center;
      }
    }
  `]
})
export class InventoryComponent implements OnInit {
  inventoryItems: InventoryItem[] = [];
  totalItems: number = 0;
  lowStockItems: number = 0;
  outOfStockItems: number = 0;
  totalValue: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadInventoryData();
  }

  loadInventoryData() {
    // Récupérer les données d'inventaire depuis le backend
    this.http.get<InventoryItem[]>('/api/inventory').subscribe({
      next: (data) => {
        this.inventoryItems = data.map(item => ({
          ...item,
          // Ajouter des valeurs par défaut pour les champs optionnels
          minQuantity: item.minQuantity || 0,
          maxQuantity: item.maxQuantity || 100,
          location: item.location || 'Entrepôt principal',
          category: item.category || 'Non catégorisé',
          lastUpdated: item.lastUpdated || new Date().toISOString().split('T')[0]
        }));
        
        this.calculateMetrics();
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'inventaire:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackInventoryData();
      }
    });
  }

  loadFallbackInventoryData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.inventoryItems = [
      {
        id: 1,
        name: 'Laptop Gaming Pro',
        sku: 'LAP-001',
        quantity: 45,
        minQuantity: 10,
        maxQuantity: 100,
        location: 'Entrepôt A',
        category: 'Électronique',
        lastUpdated: '2024-01-15'
      },
      {
        id: 2,
        name: 'Smartphone Galaxy S24',
        sku: 'PHN-002',
        quantity: 32,
        minQuantity: 15,
        maxQuantity: 80,
        location: 'Entrepôt B',
        category: 'Mobile',
        lastUpdated: '2024-01-14'
      }
    ];

    this.calculateMetrics();
  }

  calculateMetrics() {
    this.totalItems = this.inventoryItems.reduce((sum, item) => sum + item.quantity, 0);
    this.lowStockItems = this.inventoryItems.filter(item => item.quantity <= item.minQuantity).length;
    this.outOfStockItems = this.inventoryItems.filter(item => item.quantity === 0).length;
    this.totalValue = this.inventoryItems.reduce((sum, item) => sum + (item.quantity * 100), 0); // Prix simulé
  }

  getStockStatus(quantity: number, minQuantity: number): string {
    if (quantity === 0) return 'RUPTURE';
    if (quantity <= minQuantity) return 'STOCK FAIBLE';
    return 'EN STOCK';
  }

  getStockStatusColor(quantity: number, minQuantity: number): string {
    if (quantity === 0) return 'warn';
    if (quantity <= minQuantity) return 'accent';
    return 'primary';
  }

  getStockPercentage(quantity: number, maxQuantity: number): number {
    return (quantity / maxQuantity) * 100;
  }

  getStockProgressColor(quantity: number, minQuantity: number): string {
    if (quantity === 0) return 'warn';
    if (quantity <= minQuantity) return 'accent';
    return 'primary';
  }

  adjustStock(item: InventoryItem) {
    // TODO: Implémenter l'ajustement de stock
    console.log('Ajuster le stock pour:', item.name);
  }

  viewHistory(item: InventoryItem) {
    // TODO: Implémenter la vue de l'historique
    console.log('Voir l\'historique pour:', item.name);
  }
}



