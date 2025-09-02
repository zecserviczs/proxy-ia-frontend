import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface Order {
  id: number;
  date: string;
  customerName: string;
  customerEmail: string;
  products: OrderProduct[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  estimatedDelivery: string;
}

interface OrderProduct {
  name: string;
  quantity: number;
  price: number;
  image: string;
}

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTableModule,
    MatBadgeModule,
    RouterModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="container">
      <div class="page-header">
        <h1 class="page-title">📋 Commandes</h1>
        <p class="page-subtitle">Suivi de vos commandes clients</p>
      </div>
      
      <!-- Métriques des commandes -->
      <div class="metrics-grid">
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📊</div>
            <div class="metric-value">{{ totalOrders }}</div>
            <div class="metric-label">Total</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">⏳</div>
            <div class="metric-value">{{ pendingOrders }}</div>
            <div class="metric-label">En attente</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">🚚</div>
            <div class="metric-value">{{ processingOrders }}</div>
            <div class="metric-label">En cours</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">✅</div>
            <div class="metric-value">{{ completedOrders }}</div>
            <div class="metric-label">Terminées</div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Filtres de statut -->
      <div class="filters-section">
        <mat-card>
          <mat-card-content>
            <div class="filter-chips">
              <mat-chip 
                *ngFor="let status of orderStatuses" 
                [color]="selectedStatus === status.value ? 'primary' : 'default'"
                (click)="filterByStatus(status.value)">
                {{ status.label }}
              </mat-chip>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Liste des commandes -->
      <div class="orders-list">
        <ng-container *ngIf="filteredOrders && filteredOrders.length; else empty">
          <mat-card *ngFor="let order of filteredOrders" class="order-card">
            <mat-card-header>
              <div class="order-header">
                <div class="order-info">
                  <div class="order-id">Commande #{{ order.id }}</div>
                  <div class="order-date">{{ order.date | date:'medium' }}</div>
                </div>
                <div class="order-status">
                  <mat-chip 
                    [color]="getStatusColor(order.status)">
                    {{ getStatusLabel(order.status) }}
                  </mat-chip>
                </div>
              </div>
            </mat-card-header>
            
            <mat-card-content>
              <div class="customer-section">
                <div class="customer-info">
                  <mat-icon>person</mat-icon>
                  <div>
                    <div class="customer-name">{{ order.customerName }}</div>
                    <div class="customer-email">{{ order.customerEmail }}</div>
                  </div>
                </div>
                <div class="payment-status">
                  <mat-chip 
                    [color]="getPaymentStatusColor(order.paymentStatus)">
                    {{ getPaymentStatusLabel(order.paymentStatus) }}
                  </mat-chip>
                </div>
              </div>
              
              <div class="products-section">
                <div class="section-title">Produits commandés</div>
                <div class="products-list">
                  <div *ngFor="let product of order.products" class="product-item">
                    <div class="product-image">{{ product.image }}</div>
                    <div class="product-details">
                      <div class="product-name">{{ product.name }}</div>
                      <div class="product-quantity">Quantité: {{ product.quantity }}</div>
                      <div class="product-price">€{{ product.price | number:'1.2-2' }}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="order-summary">
                <div class="summary-row">
                  <span>Total:</span>
                  <span class="total-amount">€{{ order.totalAmount | number:'1.2-2' }}</span>
                </div>
                <div class="summary-row">
                  <span>Livraison estimée:</span>
                  <span>{{ order.estimatedDelivery | date:'shortDate' }}</span>
                </div>
                <div class="summary-row">
                  <span>Adresse:</span>
                  <span class="shipping-address">{{ order.shippingAddress }}</span>
                </div>
              </div>
            </mat-card-content>
            
            <mat-card-actions>
              <button mat-button color="primary" (click)="viewOrderDetails(order)">
                <mat-icon>visibility</mat-icon>
                Détails
              </button>
              <button mat-button color="accent" (click)="updateOrderStatus(order)">
                <mat-icon>edit</mat-icon>
                Modifier
              </button>
              <button mat-button color="warn" (click)="cancelOrder(order)">
                <mat-icon>cancel</mat-icon>
                Annuler
              </button>
            </mat-card-actions>
          </mat-card>
        </ng-container>
        
        <ng-template #empty>
          <mat-card class="empty-state">
            <mat-card-content>
              <div class="empty-icon">📋</div>
              <p>Aucune commande trouvée</p>
              <p class="empty-subtitle">Les commandes apparaîtront ici une fois créées</p>
            </mat-card-content>
          </mat-card>
        </ng-template>
      </div>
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
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    
    .metric-card {
      text-align: center;
      transition: transform 0.3s ease;
    }
    
    .metric-card:hover {
      transform: translateY(-2px);
    }
    
    .metric-icon {
      font-size: 2rem;
      margin-bottom: 12px;
    }
    
    .metric-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1976d2;
      margin-bottom: 4px;
    }
    
    .metric-label {
      color: #666;
      font-size: 0.8rem;
    }
    
    .filters-section {
      margin-bottom: 24px;
    }
    
    .filter-chips {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    
    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    .order-card {
      transition: box-shadow 0.3s ease;
    }
    
    .order-card:hover {
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    
    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      width: 100%;
    }
    
    .order-id {
      font-weight: 600;
      color: #1976d2;
      font-size: 1.1rem;
      margin-bottom: 4px;
    }
    
    .order-date {
      font-size: 0.9rem;
      color: #666;
    }
    
    .customer-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 20px 0;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
    }
    
    .customer-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .customer-name {
      font-weight: 600;
      color: #333;
    }
    
    .customer-email {
      font-size: 0.9rem;
      color: #666;
    }
    
    .products-section {
      margin: 20px 0;
    }
    
    .section-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 12px;
      font-size: 1rem;
    }
    
    .products-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .product-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: #f8f9fa;
      border-radius: 6px;
    }
    
    .product-image {
      font-size: 2rem;
      min-width: 40px;
      text-align: center;
    }
    
    .product-details {
      flex: 1;
    }
    
    .product-name {
      font-weight: 500;
      color: #333;
      margin-bottom: 4px;
    }
    
    .product-quantity,
    .product-price {
      font-size: 0.9rem;
      color: #666;
    }
    
    .order-summary {
      margin: 20px 0;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #e9ecef;
    }
    
    .summary-row:last-child {
      border-bottom: none;
    }
    
    .total-amount {
      font-weight: 700;
      color: #2e7d32;
      font-size: 1.1rem;
    }
    
    .shipping-address {
      max-width: 200px;
      text-align: right;
      font-size: 0.9rem;
    }
    
    .order-card mat-card-actions {
      display: flex;
      gap: 12px;
      padding: 16px;
      justify-content: center;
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
      margin-bottom: 8px;
    }
    
    .empty-subtitle {
      font-size: 0.9rem;
      color: #999;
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
        gap: 12px;
      }
      
      .order-header {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
      
      .customer-section {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
      
      .order-card mat-card-actions {
        flex-direction: column;
        gap: 8px;
      }
      
      .filter-chips {
        justify-content: center;
      }
    }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedStatus: string = 'all';
  
  totalOrders: number = 0;
  pendingOrders: number = 0;
  processingOrders: number = 0;
  completedOrders: number = 0;

  orderStatuses = [
    { value: 'all', label: 'Toutes' },
    { value: 'pending', label: 'En attente' },
    { value: 'processing', label: 'En cours' },
    { value: 'shipped', label: 'Expédiées' },
    { value: 'delivered', label: 'Livrées' },
    { value: 'cancelled', label: 'Annulées' }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadOrdersData();
  }

  loadOrdersData() {
    // Récupérer les données de commandes depuis le backend
    this.http.get<any[]>('/api/orders').subscribe({
      next: (data) => {
        this.orders = data.map(order => ({
          ...order,
          // Ajouter des valeurs par défaut pour les champs optionnels
          products: order.products || [],
          customerEmail: order.customerEmail || 'email@example.com',
          shippingAddress: order.shippingAddress || 'Adresse non spécifiée',
          paymentStatus: order.paymentStatus || 'pending',
          estimatedDelivery: order.estimatedDelivery || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: order.status || 'pending'
        }));
        
        this.filteredOrders = [...this.orders];
        this.calculateMetrics();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des commandes:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackOrdersData();
      }
    });
  }

  loadFallbackOrdersData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.orders = [
      {
        id: 2001,
        date: '2024-01-15T09:00:00',
        customerName: 'Jean Dupont',
        customerEmail: 'jean.dupont@email.com',
        products: [
          { name: 'Laptop Gaming Pro', quantity: 1, price: 1299.99, image: '💻' },
          { name: 'Souris Gaming', quantity: 1, price: 49.99, image: '🖱️' }
        ],
        totalAmount: 1349.98,
        status: 'processing',
        shippingAddress: '123 Rue de la Paix, 75001 Paris',
        paymentStatus: 'paid',
        estimatedDelivery: '2024-01-20'
      },
      {
        id: 2002,
        date: '2024-01-15T11:30:00',
        customerName: 'Marie Martin',
        customerEmail: 'marie.martin@email.com',
        products: [
          { name: 'Smartphone Galaxy S24', quantity: 1, price: 899.99, image: '📱' }
        ],
        totalAmount: 899.99,
        status: 'pending',
        shippingAddress: '456 Avenue des Champs, 75008 Paris',
        paymentStatus: 'pending',
        estimatedDelivery: '2024-01-22'
      }
    ];

    this.filteredOrders = [...this.orders];
    this.calculateMetrics();
  }

  calculateMetrics() {
    this.totalOrders = this.orders.length;
    this.pendingOrders = this.orders.filter(order => order.status === 'pending').length;
    this.processingOrders = this.orders.filter(order => order.status === 'processing').length;
    this.completedOrders = this.orders.filter(order => 
      order.status === 'delivered' || order.status === 'shipped'
    ).length;
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    if (status === 'all') {
      this.filteredOrders = [...this.orders];
    } else {
      this.filteredOrders = this.orders.filter(order => order.status === status);
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending': return 'warn';
      case 'processing': return 'accent';
      case 'shipped': return 'primary';
      case 'delivered': return 'primary';
      case 'cancelled': return 'warn';
      default: return 'default';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return 'En attente';
      case 'processing': return 'En cours';
      case 'shipped': return 'Expédiée';
      case 'delivered': return 'Livrée';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  }

  getPaymentStatusColor(status: string): string {
    switch (status) {
      case 'paid': return 'primary';
      case 'pending': return 'warn';
      case 'failed': return 'warn';
      default: return 'default';
    }
  }

  getPaymentStatusLabel(status: string): string {
    switch (status) {
      case 'paid': return 'Payé';
      case 'pending': return 'En attente';
      case 'failed': return 'Échoué';
      default: return status;
    }
  }

  viewOrderDetails(order: Order) {
    // TODO: Implémenter la vue des détails de commande
    console.log('Voir les détails de la commande:', order.id);
  }

  updateOrderStatus(order: Order) {
    // TODO: Implémenter la modification du statut
    console.log('Modifier le statut de la commande:', order.id);
  }

  cancelOrder(order: Order) {
    // TODO: Implémenter l'annulation de commande
    console.log('Annuler la commande:', order.id);
  }
}
