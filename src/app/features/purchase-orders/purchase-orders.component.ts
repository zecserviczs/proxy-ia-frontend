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

interface PurchaseOrder {
  id: number;
  date: string;
  supplierName: string;
  supplierEmail: string;
  products: PurchaseOrderProduct[];
  totalAmount: number;
  status: 'draft' | 'sent' | 'confirmed' | 'shipped' | 'received' | 'cancelled';
  expectedDelivery: string;
  notes: string;
}

interface PurchaseOrderProduct {
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  sku: string;
}

@Component({
  selector: 'app-purchase-orders',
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
    RouterModule
  ],
  template: `
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">📦 Commandes Fournisseurs</h1>
        <p class="page-subtitle">Gestion de vos achats et approvisionnements</p>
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
            <div class="metric-icon">📝</div>
            <div class="metric-value">{{ draftOrders }}</div>
            <div class="metric-label">Brouillons</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📤</div>
            <div class="metric-value">{{ sentOrders }}</div>
            <div class="metric-label">Envoyées</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">✅</div>
            <div class="metric-value">{{ receivedOrders }}</div>
            <div class="metric-label">Reçues</div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Actions rapides -->
      <mat-card class="actions-card">
        <mat-card-content>
          <div class="actions-grid">
            <button mat-raised-button color="primary" (click)="createNewOrder()">
              <mat-icon>add</mat-icon>
              Nouvelle Commande
            </button>
            <button mat-raised-button color="accent" (click)="importFromInventory()">
              <mat-icon>inventory</mat-icon>
              Importer depuis l'Inventaire
            </button>
            <button mat-raised-button color="warn" (click)="bulkActions()">
              <mat-icon>settings</mat-icon>
              Actions en Lot
            </button>
          </div>
        </mat-card-content>
      </mat-card>
      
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
              <div class="supplier-section">
                <div class="supplier-info">
                  <mat-icon>business</mat-icon>
                  <div>
                    <div class="supplier-name">{{ order.supplierName }}</div>
                    <div class="supplier-email">{{ order.supplierEmail }}</div>
                  </div>
                </div>
                <div class="delivery-info">
                  <div class="delivery-label">Livraison prévue:</div>
                  <div class="delivery-date">{{ order.expectedDelivery | date:'shortDate' }}</div>
                </div>
              </div>
              
              <div class="products-section">
                <div class="section-title">Produits commandés</div>
                <div class="products-list">
                  <div *ngFor="let product of order.products" class="product-item">
                    <div class="product-details">
                      <div class="product-name">{{ product.name }}</div>
                      <div class="product-sku">SKU: {{ product.sku }}</div>
                    </div>
                    <div class="product-quantity">
                      <span class="quantity">{{ product.quantity }}</span>
                      <span class="unit">unités</span>
                    </div>
                    <div class="product-pricing">
                      <div class="unit-price">€{{ product.unitPrice | number:'1.2-2' }}/unité</div>
                      <div class="total-price">€{{ product.totalPrice | number:'1.2-2' }}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="order-summary">
                <div class="summary-row">
                  <span>Total de la commande:</span>
                  <span class="total-amount">€{{ order.totalAmount | number:'1.2-2' }}</span>
                </div>
                <div class="summary-row" *ngIf="order.notes">
                  <span>Notes:</span>
                  <span class="notes">{{ order.notes }}</span>
                </div>
              </div>
            </mat-card-content>
            
            <mat-card-actions>
              <button mat-button color="primary" (click)="viewOrderDetails(order)">
                <mat-icon>visibility</mat-icon>
                Détails
              </button>
              <button mat-button color="accent" (click)="editOrder(order)">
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
              <div class="empty-icon">📦</div>
              <p>Aucune commande fournisseur trouvée</p>
              <p class="empty-subtitle">Créez votre première commande pour commencer</p>
              <button mat-raised-button color="primary" (click)="createNewOrder()">
                <mat-icon>add</mat-icon>
                Créer une Commande
              </button>
            </mat-card-content>
          </mat-card>
        </ng-template>
      </div>
    </div>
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
    
    .actions-card {
      margin-bottom: 24px;
    }
    
    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
    
    .actions-grid button {
      padding: 16px;
      font-size: 1rem;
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
    
    .supplier-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 20px 0;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
    }
    
    .supplier-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .supplier-name {
      font-weight: 600;
      color: #333;
    }
    
    .supplier-email {
      font-size: 0.9rem;
      color: #666;
    }
    
    .delivery-info {
      text-align: right;
    }
    
    .delivery-label {
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 4px;
    }
    
    .delivery-date {
      font-weight: 600;
      color: #333;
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
      gap: 16px;
      padding: 12px;
      background: #f8f9fa;
      border-radius: 6px;
    }
    
    .product-details {
      flex: 1;
    }
    
    .product-name {
      font-weight: 500;
      color: #333;
      margin-bottom: 4px;
    }
    
    .product-sku {
      font-size: 0.9rem;
      color: #666;
    }
    
    .product-quantity {
      text-align: center;
      min-width: 80px;
    }
    
    .quantity {
      font-size: 1.2rem;
      font-weight: 700;
      color: #1976d2;
      display: block;
    }
    
    .unit {
      font-size: 0.8rem;
      color: #666;
    }
    
    .product-pricing {
      text-align: right;
      min-width: 120px;
    }
    
    .unit-price {
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 4px;
    }
    
    .total-price {
      font-weight: 600;
      color: #2e7d32;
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
    
    .notes {
      max-width: 300px;
      text-align: right;
      font-size: 0.9rem;
      font-style: italic;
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
        gap: 12px;
      }
      
      .actions-grid {
        grid-template-columns: 1fr;
      }
      
      .order-header {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
      
      .supplier-section {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
      
      .product-item {
        flex-direction: column;
        gap: 12px;
        text-align: center;
      }
      
      .product-pricing {
        text-align: center;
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
export class PurchaseOrdersComponent implements OnInit {
  orders: PurchaseOrder[] = [];
  filteredOrders: PurchaseOrder[] = [];
  selectedStatus: string = 'all';
  
  totalOrders: number = 0;
  draftOrders: number = 0;
  sentOrders: number = 0;
  receivedOrders: number = 0;

  orderStatuses = [
    { value: 'all', label: 'Toutes' },
    { value: 'draft', label: 'Brouillons' },
    { value: 'sent', label: 'Envoyées' },
    { value: 'confirmed', label: 'Confirmées' },
    { value: 'shipped', label: 'Expédiées' },
    { value: 'received', label: 'Reçues' },
    { value: 'cancelled', label: 'Annulées' }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPurchaseOrdersData();
  }

  loadPurchaseOrdersData() {
    // Récupérer les données de commandes fournisseurs depuis le backend
    this.http.get<any[]>('/api/purchase-orders').subscribe({
      next: (data) => {
        this.orders = data.map(order => ({
          ...order,
          // Ajouter des valeurs par défaut pour les champs optionnels
          products: order.products || [],
          supplierEmail: order.supplierEmail || 'supplier@example.com',
          expectedDelivery: order.expectedDelivery || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: order.notes || 'Aucune note',
          status: order.status || 'draft'
        }));
        
        this.filteredOrders = [...this.orders];
        this.calculateMetrics();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des commandes fournisseurs:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackPurchaseOrdersData();
      }
    });
  }

  loadFallbackPurchaseOrdersData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.orders = [
      {
        id: 3001,
        date: '2024-01-15T08:00:00',
        supplierName: 'TechCorp Solutions',
        supplierEmail: 'orders@techcorp.com',
        products: [
          { name: 'Laptop Gaming Pro', quantity: 50, unitPrice: 1200.00, totalPrice: 60000.00, sku: 'LAP-001' },
          { name: 'Souris Gaming', quantity: 100, unitPrice: 45.00, totalPrice: 4500.00, sku: 'MOU-001' }
        ],
        totalAmount: 64500.00,
        status: 'confirmed',
        expectedDelivery: '2024-01-25',
        notes: 'Livraison en entrepôt principal'
      },
      {
        id: 3002,
        date: '2024-01-14T10:30:00',
        supplierName: 'MobileTech Inc',
        supplierEmail: 'purchasing@mobiletech.com',
        products: [
          { name: 'Smartphone Galaxy S24', quantity: 75, unitPrice: 850.00, totalPrice: 63750.00, sku: 'PHN-002' }
        ],
        totalAmount: 63750.00,
        status: 'sent',
        expectedDelivery: '2024-01-30',
        notes: 'Commande urgente pour stock'
      }
    ];

    this.filteredOrders = [...this.orders];
    this.calculateMetrics();
  }

  calculateMetrics() {
    this.totalOrders = this.orders.length;
    this.draftOrders = this.orders.filter(order => order.status === 'draft').length;
    this.sentOrders = this.orders.filter(order => order.status === 'sent').length;
    this.receivedOrders = this.orders.filter(order => order.status === 'received').length;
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
      case 'draft': return 'default';
      case 'sent': return 'accent';
      case 'confirmed': return 'primary';
      case 'shipped': return 'primary';
      case 'received': return 'primary';
      case 'cancelled': return 'warn';
      default: return 'default';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'draft': return 'Brouillon';
      case 'sent': return 'Envoyée';
      case 'confirmed': return 'Confirmée';
      case 'shipped': return 'Expédiée';
      case 'received': return 'Reçue';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  }

  createNewOrder() {
    // TODO: Implémenter la création de nouvelle commande
    console.log('Créer une nouvelle commande fournisseur');
  }

  importFromInventory() {
    // TODO: Implémenter l'import depuis l'inventaire
    console.log('Importer depuis l\'inventaire');
  }

  bulkActions() {
    // TODO: Implémenter les actions en lot
    console.log('Actions en lot');
  }

  viewOrderDetails(order: PurchaseOrder) {
    // TODO: Implémenter la vue des détails de commande
    console.log('Voir les détails de la commande:', order.id);
  }

  editOrder(order: PurchaseOrder) {
    // TODO: Implémenter la modification de commande
    console.log('Modifier la commande:', order.id);
  }

  cancelOrder(order: PurchaseOrder) {
    // TODO: Implémenter l'annulation de commande
    console.log('Annuler la commande:', order.id);
  }
}



