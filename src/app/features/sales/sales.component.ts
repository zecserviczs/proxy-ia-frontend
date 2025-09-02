import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface Sale {
  id: number;
  date: string;
  customerName: string;
  products: string[];
  totalAmount: number;
  status: 'completed' | 'pending' | 'cancelled';
  paymentMethod: string;
}

interface SalesMetrics {
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  topProduct: string;
  conversionRate: number;
}

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTableModule,
    HttpClientModule,
    RouterModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="container">
      <div class="page-header">
        <h1 class="page-title">💰 Ventes</h1>
        <p class="page-subtitle">Suivi de vos performances commerciales</p>
      </div>
      
      <!-- Métriques de vente -->
      <div class="metrics-grid">
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">💵</div>
            <div class="metric-value">€{{ salesMetrics.totalSales | number:'1.0-0' }}</div>
            <div class="metric-label">Chiffre d'Affaires</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📋</div>
            <div class="metric-value">{{ salesMetrics.totalOrders }}</div>
            <div class="metric-label">Commandes</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📊</div>
            <div class="metric-value">€{{ salesMetrics.averageOrderValue | number:'1.0-0' }}</div>
            <div class="metric-label">Panier Moyen</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">🎯</div>
            <div class="metric-value">{{ salesMetrics.conversionRate }}%</div>
            <div class="metric-label">Taux de Conversion</div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Produit le plus vendu -->
      <mat-card class="top-product-card">
        <mat-card-header>
          <mat-card-title>🏆 Produit le Plus Vendu</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="top-product-info">
            <div class="product-name">{{ salesMetrics.topProduct }}</div>
            <div class="product-stats">
              <span class="stat-item">
                <mat-icon>trending_up</mat-icon>
                +15% ce mois
              </span>
              <span class="stat-item">
                <mat-icon>star</mat-icon>
                4.8/5 étoiles
              </span>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
      
      <!-- Liste des ventes récentes -->
      <mat-card class="sales-list-card">
        <mat-card-header>
          <mat-card-title>Ventes Récentes</mat-card-title>
          <mat-card-subtitle>Historique de vos transactions</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <ng-container *ngIf="sales && sales.length; else empty">
            <div *ngFor="let sale of sales" class="sale-item">
              <div class="sale-header">
                <div class="sale-id">#{{ sale.id }}</div>
                <div class="sale-date">{{ sale.date | date:'short' }}</div>
                <mat-chip 
                  [color]="getStatusColor(sale.status)" 
                  selected>
                  {{ getStatusLabel(sale.status) }}
                </mat-chip>
              </div>
              
              <div class="sale-details">
                <div class="customer-info">
                  <mat-icon>person</mat-icon>
                  <span>{{ sale.customerName }}</span>
                </div>
                
                <div class="products-info">
                  <mat-icon>inventory</mat-icon>
                  <span>{{ sale.products.join(', ') }}</span>
                </div>
                
                <div class="payment-info">
                  <mat-icon>payment</mat-icon>
                  <span>{{ sale.paymentMethod }}</span>
                </div>
              </div>
              
              <div class="sale-amount">
                <div class="amount-value">€{{ sale.totalAmount | number:'1.2-2' }}</div>
                <div class="amount-label">Total</div>
              </div>
              
              <div class="sale-actions">
                <button mat-button color="primary" (click)="viewSaleDetails(sale)">
                  <mat-icon>visibility</mat-icon>
                  Détails
                </button>
                <button mat-button color="accent" (click)="downloadInvoice(sale)">
                  <mat-icon>download</mat-icon>
                  Facture
                </button>
              </div>
            </div>
          </ng-container>
          
          <ng-template #empty>
            <div class="empty-state">
              <div class="empty-icon">💰</div>
              <p>Aucune vente enregistrée</p>
              <button mat-raised-button color="primary" routerLink="/products">
                <mat-icon>add_shopping_cart</mat-icon>
                Créer une vente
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
    
    .top-product-card {
      margin-bottom: 32px;
    }
    
    .top-product-info {
      text-align: center;
    }
    
    .product-name {
      font-size: 1.5rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 16px;
    }
    
    .product-stats {
      display: flex;
      justify-content: center;
      gap: 24px;
    }
    
    .stat-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #666;
      font-size: 0.9rem;
    }
    
    .sales-list-card {
      margin-bottom: 24px;
    }
    
    .sale-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
      border-bottom: 1px solid #eee;
      transition: background-color 0.3s ease;
    }
    
    .sale-item:hover {
      background-color: #f8f9fa;
    }
    
    .sale-item:last-child {
      border-bottom: none;
    }
    
    .sale-header {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 120px;
    }
    
    .sale-id {
      font-weight: 600;
      color: #1976d2;
    }
    
    .sale-date {
      font-size: 0.8rem;
      color: #666;
    }
    
    .sale-details {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .customer-info,
    .products-info,
    .payment-info {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
      color: #333;
    }
    
    .sale-amount {
      text-align: center;
      min-width: 100px;
    }
    
    .amount-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #2e7d32;
      margin-bottom: 4px;
    }
    
    .amount-label {
      font-size: 0.8rem;
      color: #666;
    }
    
    .sale-actions {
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
      
      .sale-item {
        flex-direction: column;
        align-items: stretch;
        gap: 16px;
      }
      
      .sale-header {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
      
      .sale-actions {
        flex-direction: row;
        justify-content: center;
      }
      
      .product-stats {
        flex-direction: column;
        gap: 12px;
      }
    }
  `]
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];
  salesMetrics: SalesMetrics = {
    totalSales: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    topProduct: '',
    conversionRate: 0
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadSalesData();
  }

  loadSalesData() {
    // Récupérer les données de vente depuis le backend
    this.http.get<Sale[]>('/api/sales').subscribe({
      next: (data) => {
        this.sales = data.map(sale => ({
          ...sale,
          // Ajouter des valeurs par défaut pour les champs optionnels
          products: sale.products || [],
          paymentMethod: sale.paymentMethod || 'Non spécifié',
          status: sale.status || 'pending'
        }));
        
        this.calculateSalesMetrics();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des ventes:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackSalesData();
      }
    });
  }

  loadFallbackSalesData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.sales = [
      {
        id: 1001,
        date: '2024-01-15T10:30:00',
        customerName: 'Jean Dupont',
        products: ['Laptop Gaming Pro', 'Souris Gaming'],
        totalAmount: 1349.99,
        status: 'completed',
        paymentMethod: 'Carte bancaire'
      },
      {
        id: 1002,
        date: '2024-01-15T14:15:00',
        customerName: 'Marie Martin',
        products: ['Smartphone Galaxy S24'],
        totalAmount: 899.99,
        status: 'completed',
        paymentMethod: 'PayPal'
      }
    ];

    this.calculateSalesMetrics();
  }

  calculateSalesMetrics() {
    const completedSales = this.sales.filter(sale => sale.status === 'completed');
    
    this.salesMetrics.totalSales = completedSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    this.salesMetrics.totalOrders = this.sales.length;
    this.salesMetrics.averageOrderValue = this.salesMetrics.totalSales / completedSales.length || 0;
    this.salesMetrics.topProduct = 'Laptop Gaming Pro'; // Simulation
    this.salesMetrics.conversionRate = 78.5; // Simulation
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'primary';
      case 'pending': return 'accent';
      case 'cancelled': return 'warn';
      default: return 'default';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'completed': return 'Terminée';
      case 'pending': return 'En attente';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  }

  viewSaleDetails(sale: Sale) {
    // TODO: Implémenter la vue des détails de vente
    console.log('Voir les détails de la vente:', sale.id);
  }

  downloadInvoice(sale: Sale) {
    // TODO: Implémenter le téléchargement de facture
    console.log('Télécharger la facture pour:', sale.id);
  }
}



