import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  category?: string;
  stock?: number;
  image?: string;
  description?: string;
  rating?: number;
  status?: 'active' | 'inactive' | 'out_of_stock';
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatBadgeModule,
    MatProgressBarModule,
    MatTabsModule,
    FormsModule,
    HttpClientModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="products-container">
      <!-- Header avec actions -->
      <div class="products-header">
        <div class="header-content">
          <div class="header-info">
            <h1 class="page-title">
              <mat-icon>inventory</mat-icon>
              Catalogue Produits
            </h1>
            <p class="page-subtitle">Gérez votre inventaire et vos produits</p>
            <div class="stats-bar">
              <div class="stat-item">
                <span class="stat-value">{{ products.length }}</span>
                <span class="stat-label">Produits</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ getActiveProducts() }}</span>
                <span class="stat-label">Actifs</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">{{ getLowStockProducts() }}</span>
                <span class="stat-label">Stock Faible</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">€{{ getTotalValue() | number:'1.0-0' }}</span>
                <span class="stat-label">Valeur Totale</span>
              </div>
            </div>
          </div>
          <div class="header-actions">
            <button mat-raised-button color="primary" class="action-btn">
              <mat-icon>add</mat-icon>
              Nouveau Produit
            </button>
            <button mat-raised-button color="accent" class="action-btn">
              <mat-icon>upload</mat-icon>
              Importer
            </button>
            <button mat-raised-button class="action-btn">
              <mat-icon>download</mat-icon>
              Exporter
            </button>
          </div>
        </div>
      </div>

      <!-- Filtres et recherche -->
      <div class="filters-section">
        <mat-card class="filters-card">
          <div class="filters-content">
            <div class="search-box">
              <mat-form-field appearance="outline" class="search-field">
                <mat-label>Rechercher un produit</mat-label>
                <input matInput [(ngModel)]="searchTerm" placeholder="Nom, SKU, description...">
                <mat-icon matSuffix>search</mat-icon>
              </mat-form-field>
            </div>
            
            <div class="filter-controls">
              <mat-form-field appearance="outline" class="filter-field">
                <mat-label>Catégorie</mat-label>
                <mat-select [(ngModel)]="selectedCategory">
                  <mat-option value="">Toutes les catégories</mat-option>
                  <mat-option *ngFor="let category of categories" [value]="category">
                    {{ category }}
                  </mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="filter-field">
                <mat-label>Statut</mat-label>
                <mat-select [(ngModel)]="selectedStatus">
                  <mat-option value="">Tous les statuts</mat-option>
                  <mat-option value="active">Actif</mat-option>
                  <mat-option value="inactive">Inactif</mat-option>
                  <mat-option value="out_of_stock">Rupture de stock</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="filter-field">
                <mat-label>Prix</mat-label>
                <mat-select [(ngModel)]="priceFilter">
                  <mat-option value="">Tous les prix</mat-option>
                  <mat-option value="low">0€ - 50€</mat-option>
                  <mat-option value="medium">50€ - 200€</mat-option>
                  <mat-option value="high">200€+</mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <div class="view-controls">
              <button mat-button [class.active]="viewMode === 'grid'" (click)="setViewMode('grid')">
                <mat-icon>grid_view</mat-icon>
                Grille
              </button>
              <button mat-button [class.active]="viewMode === 'list'" (click)="setViewMode('list')">
                <mat-icon>list</mat-icon>
                Liste
              </button>
            </div>
          </div>
        </mat-card>
      </div>

      <!-- Contenu principal -->
      <div class="products-content">
        <ng-container *ngIf="filteredProducts.length > 0; else emptyState">
          <!-- Vue Grille -->
          <div class="products-grid" *ngIf="viewMode === 'grid'">
            <mat-card class="product-card" *ngFor="let product of filteredProducts" 
                     [class]="'status-' + (product.status || 'active')">
              <div class="product-image">
                <div class="image-placeholder">{{ product.image || '📦' }}</div>
                <div class="product-badges">
                  <mat-chip *ngIf="product.stock && product.stock < 10" color="warn" class="stock-badge">
                    Stock Faible
                  </mat-chip>
                  <mat-chip *ngIf="product.status === 'out_of_stock'" color="warn" class="stock-badge">
                    Rupture
                  </mat-chip>
                </div>
                <div class="product-actions">
                  <button mat-icon-button color="primary" title="Modifier">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="accent" title="Voir détails">
                    <mat-icon>visibility</mat-icon>
                  </button>
                </div>
              </div>
              
              <mat-card-content class="product-content">
                <div class="product-header">
                  <h3 class="product-name">{{ product.name }}</h3>
                  <div class="product-rating" *ngIf="product.rating">
                    <mat-icon *ngFor="let star of getStars(product.rating)" class="star">star</mat-icon>
                    <span class="rating-text">{{ product.rating }}/5</span>
                  </div>
                </div>
                
                <div class="product-sku">SKU: {{ product.sku }}</div>
                
                <div class="product-category" *ngIf="product.category">
                  <mat-chip>{{ product.category }}</mat-chip>
                </div>
                
                <div class="product-description" *ngIf="product.description">
                  {{ product.description }}
                </div>
                
                <div class="product-stats">
                  <div class="stat-item">
                    <mat-icon>euro</mat-icon>
                    <span class="stat-value">{{ product.price | currency:'EUR' }}</span>
                  </div>
                  <div class="stat-item" *ngIf="product.stock !== undefined">
                    <mat-icon>inventory</mat-icon>
                    <span class="stat-value">{{ product.stock }}</span>
                  </div>
                </div>
                
                <div class="stock-indicator" *ngIf="product.stock !== undefined">
                  <div class="stock-bar">
                    <mat-progress-bar 
                      [value]="getStockPercentage(product.stock)" 
                      [color]="getStockColor(product.stock)">
                    </mat-progress-bar>
                  </div>
                  <span class="stock-text">{{ getStockStatus(product.stock) }}</span>
                </div>
              </mat-card-content>
              
              <mat-card-actions class="product-actions-bottom">
                <button mat-button color="primary" class="action-btn">
                  <mat-icon>edit</mat-icon>
                  Modifier
                </button>
                <button mat-button color="accent" class="action-btn">
                  <mat-icon>visibility</mat-icon>
                  Détails
                </button>
              </mat-card-actions>
            </mat-card>
          </div>

          <!-- Vue Liste -->
          <div class="products-list" *ngIf="viewMode === 'list'">
            <mat-card class="list-header">
              <div class="list-header-content">
                <div class="header-col">Produit</div>
                <div class="header-col">SKU</div>
                <div class="header-col">Catégorie</div>
                <div class="header-col">Prix</div>
                <div class="header-col">Stock</div>
                <div class="header-col">Statut</div>
                <div class="header-col">Actions</div>
              </div>
            </mat-card>
            
            <mat-card class="list-item" *ngFor="let product of filteredProducts" 
                     [class]="'status-' + (product.status || 'active')">
              <div class="list-item-content">
                <div class="item-col product-info">
                  <div class="product-image-small">{{ product.image || '📦' }}</div>
                  <div class="product-details">
                    <div class="product-name">{{ product.name }}</div>
                    <div class="product-description" *ngIf="product.description">
                      {{ product.description }}
                    </div>
                  </div>
                </div>
                <div class="item-col">{{ product.sku }}</div>
                <div class="item-col">
                  <mat-chip *ngIf="product.category">{{ product.category }}</mat-chip>
                </div>
                <div class="item-col price">{{ product.price | currency:'EUR' }}</div>
                <div class="item-col stock">
                  <span *ngIf="product.stock !== undefined">{{ product.stock }}</span>
                  <span *ngIf="product.stock === undefined">-</span>
                </div>
                <div class="item-col status">
                  <mat-chip [color]="getStatusColor(product.status)" class="status-chip">
                    {{ getStatusLabel(product.status) }}
                  </mat-chip>
                </div>
                <div class="item-col actions">
                  <button mat-icon-button color="primary" title="Modifier">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="accent" title="Voir détails">
                    <mat-icon>visibility</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" title="Supprimer">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </div>
            </mat-card>
          </div>
        </ng-container>

        <!-- État vide -->
        <ng-template #emptyState>
          <mat-card class="empty-state">
            <div class="empty-content">
              <div class="empty-icon">📦</div>
              <h3>Aucun produit trouvé</h3>
              <p>Aucun produit ne correspond à vos critères de recherche.</p>
              <button mat-raised-button color="primary" (click)="clearFilters()">
                <mat-icon>refresh</mat-icon>
                Effacer les filtres
              </button>
            </div>
          </mat-card>
        </ng-template>
      </div>
      </div>
    </app-navigation>
  `,
  styles: [`
    .products-container {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      padding: 24px;
    }

    .products-header {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 20px;
      padding: 32px;
      margin-bottom: 24px;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
    }

    .header-info {
      flex: 1;
    }

    .page-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0 0 8px 0;
    }

    .page-title mat-icon {
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
      color: #667eea;
    }

    .page-subtitle {
      font-size: 1.1rem;
      color: #718096;
      margin: 0 0 24px 0;
    }

    .stats-bar {
      display: flex;
      gap: 32px;
      flex-wrap: wrap;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #2d3748;
    }

    .stat-label {
      font-size: 0.8rem;
      color: #718096;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .action-btn {
      padding: 12px 20px;
      border-radius: 12px;
      font-weight: 600;
    }

    .filters-section {
      margin-bottom: 24px;
    }

    .filters-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .filters-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .search-box {
      flex: 1;
    }

    .search-field {
      width: 100%;
    }

    .filter-controls {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .filter-field {
      min-width: 200px;
    }

    .view-controls {
      display: flex;
      gap: 8px;
    }

    .view-controls button {
      border-radius: 8px;
    }

    .view-controls button.active {
      background: #667eea;
      color: white;
    }

    .products-content {
      min-height: 400px;
    }

    /* Vue Grille */
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .product-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.3s ease;
      border: 1px solid #e2e8f0;
    }

    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
    }

    .product-image {
      position: relative;
      height: 200px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .image-placeholder {
      font-size: 4rem;
      color: white;
    }

    .product-badges {
      position: absolute;
      top: 12px;
      left: 12px;
      display: flex;
      gap: 8px;
    }

    .product-actions {
      position: absolute;
      top: 12px;
      right: 12px;
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .product-card:hover .product-actions {
      opacity: 1;
    }

    .product-content {
      padding: 20px;
    }

    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
    }

    .product-name {
      font-size: 1.2rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0;
      line-height: 1.3;
    }

    .product-rating {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .star {
      font-size: 16px;
      width: 16px;
      height: 16px;
      color: #fbbf24;
    }

    .rating-text {
      font-size: 0.8rem;
      color: #718096;
    }

    .product-sku {
      font-size: 0.8rem;
      color: #64748b;
      margin-bottom: 12px;
      font-family: monospace;
    }

    .product-category {
      margin-bottom: 12px;
    }

    .product-description {
      font-size: 0.9rem;
      color: #64748b;
      line-height: 1.5;
      margin-bottom: 16px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .product-stats {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .stat-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .stat-item mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
      color: #667eea;
    }

    .stat-value {
      font-weight: 600;
      color: #2d3748;
    }

    .stock-indicator {
      margin-bottom: 16px;
    }

    .stock-bar {
      margin-bottom: 8px;
    }

    .stock-text {
      font-size: 0.8rem;
      color: #64748b;
    }

    .product-actions-bottom {
      padding: 16px 20px;
      display: flex;
      gap: 8px;
    }

    .action-btn {
      flex: 1;
      border-radius: 8px;
    }

    /* Vue Liste */
    .products-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .list-header {
      background: #f8fafc;
      border-radius: 12px 12px 0 0;
    }

    .list-header-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr 1fr;
      gap: 16px;
      padding: 16px 20px;
      font-weight: 600;
      color: #64748b;
      font-size: 0.9rem;
    }

    .list-item {
      border-radius: 0;
      border-bottom: 1px solid #e2e8f0;
    }

    .list-item:last-child {
      border-radius: 0 0 12px 12px;
    }

    .list-item-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr 1fr;
      gap: 16px;
      padding: 16px 20px;
      align-items: center;
    }

    .product-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .product-image-small {
      font-size: 2rem;
      min-width: 40px;
    }

    .product-details {
      flex: 1;
    }

    .item-col {
      display: flex;
      align-items: center;
    }

    .price {
      font-weight: 600;
      color: #2d3748;
    }

    .stock {
      font-weight: 600;
    }

    .actions {
      display: flex;
      gap: 4px;
    }

    /* États des produits */
    .status-active {
      border-left: 4px solid #10b981;
    }

    .status-inactive {
      border-left: 4px solid #6b7280;
    }

    .status-out_of_stock {
      border-left: 4px solid #ef4444;
    }

    .status-chip {
      font-size: 0.8rem;
    }

    /* État vide */
    .empty-state {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .empty-content {
      text-align: center;
      padding: 60px 20px;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 16px;
    }

    .empty-content h3 {
      font-size: 1.5rem;
      color: #2d3748;
      margin: 0 0 8px 0;
    }

    .empty-content p {
      color: #718096;
      margin: 0 0 24px 0;
    }

    @media (max-width: 1200px) {
      .header-content {
        flex-direction: column;
        align-items: stretch;
      }
      
      .header-actions {
        justify-content: center;
      }
      
      .filter-controls {
        flex-direction: column;
      }
      
      .filter-field {
        min-width: auto;
      }
    }

    @media (max-width: 768px) {
      .products-container {
        padding: 16px;
      }
      
      .products-header {
        padding: 24px;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .stats-bar {
        gap: 16px;
      }
      
      .products-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      
      .list-header-content,
      .list-item-content {
        grid-template-columns: 1fr;
        gap: 8px;
      }
      
      .list-header-content {
        display: none;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedStatus: string = '';
  priceFilter: string = '';
  viewMode: 'grid' | 'list' = 'grid';
  categories: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    // Récupérer les produits depuis le backend
    this.http.get<Product[]>('/api/products').subscribe({
      next: (data) => {
        this.products = data.map(product => ({
          ...product,
          // Ajouter des valeurs par défaut pour les champs optionnels
          category: product.category || 'Non catégorisé',
          stock: product.stock || 0,
          image: product.image || '📦',
          description: product.description || 'Aucune description disponible',
          rating: product.rating || 0,
          status: product.status || 'active'
        }));
        
        this.filteredProducts = [...this.products];
        this.categories = [...new Set(this.products.map(p => p.category).filter((cat): cat is string => Boolean(cat)))];
        
        // Appliquer les filtres initiaux
        this.applyFilters();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackData();
      }
    });
  }

  loadFallbackData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.products = [
      {
        id: 1,
        name: 'Laptop Gaming Pro',
        sku: 'LAP-GAM-001',
        price: 1299.99,
        category: 'Informatique',
        stock: 15,
        image: '💻',
        description: 'Ordinateur portable gaming haute performance avec RTX 4070',
        rating: 4.5,
        status: 'active'
      },
      {
        id: 2,
        name: 'Smartphone Galaxy S24',
        sku: 'PHONE-S24-001',
        price: 899.99,
        category: 'Mobile',
        stock: 8,
        image: '📱',
        description: 'Smartphone Android avec appareil photo 200MP',
        rating: 4.8,
        status: 'active'
      }
    ];

    this.filteredProducts = [...this.products];
    this.categories = [...new Set(this.products.map(p => p.category).filter((cat): cat is string => Boolean(cat)))];
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = !this.searchTerm || 
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(this.searchTerm.toLowerCase()));

      const matchesCategory = !this.selectedCategory || product.category === this.selectedCategory;
      
      const matchesStatus = !this.selectedStatus || product.status === this.selectedStatus;
      
      const matchesPrice = !this.priceFilter || this.matchesPriceFilter(product.price);

      return matchesSearch && matchesCategory && matchesStatus && matchesPrice;
    });
  }

  matchesPriceFilter(price: number): boolean {
    switch (this.priceFilter) {
      case 'low': return price <= 50;
      case 'medium': return price > 50 && price <= 200;
      case 'high': return price > 200;
      default: return true;
    }
  }

  setViewMode(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedStatus = '';
    this.priceFilter = '';
    this.applyFilters();
  }

  getActiveProducts(): number {
    return this.products.filter(p => p.status === 'active').length;
  }

  getLowStockProducts(): number {
    return this.products.filter(p => p.stock !== undefined && p.stock < 10).length;
  }

  getTotalValue(): number {
    return this.products.reduce((total, p) => total + (p.price * (p.stock || 0)), 0);
  }

  getStars(rating: number): number[] {
    return Array.from({ length: Math.floor(rating) }, (_, i) => i);
  }

  getStockPercentage(stock: number): number {
    return Math.min((stock / 50) * 100, 100);
  }

  getStockColor(stock: number): string {
    if (stock === 0) return 'warn';
    if (stock < 10) return 'accent';
    return 'primary';
  }

  getStockStatus(stock: number): string {
    if (stock === 0) return 'Rupture de stock';
    if (stock < 10) return 'Stock faible';
    return 'En stock';
  }

  getStatusColor(status?: string): string {
    switch (status) {
      case 'active': return 'primary';
      case 'inactive': return 'default';
      case 'out_of_stock': return 'warn';
      default: return 'primary';
    }
  }

  getStatusLabel(status?: string): string {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'out_of_stock': return 'Rupture';
      default: return 'Actif';
    }
  }
}



