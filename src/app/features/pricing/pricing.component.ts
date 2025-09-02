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

interface PricingRule {
  id: number;
  name: string;
  type: 'percentage' | 'fixed' | 'dynamic';
  value: number;
  minPrice: number;
  maxPrice: number;
  conditions: string[];
  isActive: boolean;
  lastUpdated: string;
}

interface ProductPricing {
  id: number;
  name: string;
  currentPrice: number;
  basePrice: number;
  margin: number;
  competitorPrice: number;
  recommendedPrice: number;
  priceHistory: PricePoint[];
}

interface PricePoint {
  date: string;
  price: number;
  reason: string;
}

@Component({
  selector: 'app-pricing',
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
        <h1 class="page-title">💰 Gestion des Prix</h1>
        <p class="page-subtitle">Optimisation dynamique de vos tarifs</p>
      </div>
      
      <!-- Métriques de prix -->
      <div class="metrics-grid">
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📊</div>
            <div class="metric-value">{{ totalProducts }}</div>
            <div class="metric-label">Produits</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">📈</div>
            <div class="metric-value">{{ averageMargin }}%</div>
            <div class="metric-label">Marge Moyenne</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">🎯</div>
            <div class="metric-value">{{ optimizedProducts }}</div>
            <div class="metric-label">Prix Optimisés</div>
          </mat-card-content>
        </mat-card>
        
        <mat-card class="metric-card">
          <mat-card-content>
            <div class="metric-icon">⚠️</div>
            <div class="metric-value">{{ priceAlerts }}</div>
            <div class="metric-label">Alertes Prix</div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Actions rapides -->
      <mat-card class="actions-card">
        <mat-card-content>
          <div class="actions-grid">
            <button mat-raised-button color="primary" (click)="bulkPriceUpdate()">
              <mat-icon>update</mat-icon>
              Mise à Jour en Lot
            </button>
            <button mat-raised-button color="accent" (click)="analyzeCompetition()">
              <mat-icon>analytics</mat-icon>
              Analyse Concurrentielle
            </button>
            <button mat-raised-button color="warn" (click)="priceOptimization()">
              <mat-icon>trending_up</mat-icon>
              Optimisation IA
            </button>
          </div>
        </mat-card-content>
      </mat-card>
      
      <!-- Règles de prix -->
      <mat-card class="pricing-rules-card">
        <mat-card-header>
          <mat-card-title>📋 Règles de Prix</mat-card-title>
          <mat-card-subtitle>Configuration des stratégies tarifaires</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="rules-list">
            <div *ngFor="let rule of pricingRules" class="rule-item">
              <div class="rule-info">
                <div class="rule-name">{{ rule.name }}</div>
                <div class="rule-details">
                  <span class="rule-type">{{ getRuleTypeLabel(rule.type) }}</span>
                  <span class="rule-value">{{ getRuleValueLabel(rule.type, rule.value) }}</span>
                </div>
                <div class="rule-conditions">
                  <span *ngFor="let condition of rule.conditions" class="condition-tag">
                    {{ condition }}
                  </span>
                </div>
              </div>
              
              <div class="rule-status">
                <mat-chip 
                  [color]="rule.isActive ? 'primary' : 'default'" 
                  selected>
                  {{ rule.isActive ? 'Actif' : 'Inactif' }}
                </mat-chip>
                <div class="rule-price-range">
                  €{{ rule.minPrice }} - €{{ rule.maxPrice }}
                </div>
              </div>
              
              <div class="rule-actions">
                <button mat-button color="primary" (click)="editRule(rule)">
                  <mat-icon>edit</mat-icon>
                  Modifier
                </button>
                <button mat-button color="warn" (click)="toggleRule(rule)">
                  <mat-icon>{{ rule.isActive ? 'pause' : 'play_arrow' }}</mat-icon>
                  {{ rule.isActive ? 'Désactiver' : 'Activer' }}
                </button>
              </div>
            </div>
          </div>
          
          <div class="add-rule-section">
            <button mat-raised-button color="primary" (click)="addNewRule()">
              <mat-icon>add</mat-icon>
              Ajouter une Règle
            </button>
          </div>
        </mat-card-content>
      </mat-card>
      
      <!-- Produits et prix -->
      <mat-card class="products-pricing-card">
        <mat-card-header>
          <mat-card-title>📦 Produits et Prix</mat-card-title>
          <mat-card-subtitle>Gestion individuelle des tarifs</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="products-list">
            <div *ngFor="let product of productsPricing" class="product-pricing-item">
              <div class="product-info">
                <div class="product-name">{{ product.name }}</div>
                <div class="product-prices">
                  <div class="price-row">
                    <span class="price-label">Prix actuel:</span>
                    <span class="price-value current">€{{ product.currentPrice | number:'1.2-2' }}</span>
                  </div>
                  <div class="price-row">
                    <span class="price-label">Prix de base:</span>
                    <span class="price-value base">€{{ product.basePrice | number:'1.2-2' }}</span>
                  </div>
                  <div class="price-row">
                    <span class="price-label">Prix concurrent:</span>
                    <span class="price-value competitor">€{{ product.competitorPrice | number:'1.2-2' }}</span>
                  </div>
                </div>
              </div>
              
              <div class="pricing-analysis">
                <div class="margin-info">
                  <div class="margin-value">{{ product.margin }}%</div>
                  <div class="margin-label">Marge</div>
                </div>
                
                <div class="recommendation">
                  <div class="recommendation-label">Prix recommandé:</div>
                  <div class="recommendation-price">€{{ product.recommendedPrice | number:'1.2-2' }}</div>
                </div>
                
                <div class="price-trend">
                  <mat-progress-bar 
                    [value]="getPriceTrend(product.currentPrice, product.recommendedPrice)"
                    [color]="getPriceTrendColor(product.currentPrice, product.recommendedPrice)">
                  </mat-progress-bar>
                  <div class="trend-label">
                    {{ getPriceTrendLabel(product.currentPrice, product.recommendedPrice) }}
                  </div>
                </div>
              </div>
              
              <div class="product-actions">
                <button mat-button color="primary" (click)="viewPriceHistory(product)">
                  <mat-icon>timeline</mat-icon>
                  Historique
                </button>
                <button mat-button color="accent" (click)="updatePrice(product)">
                  <mat-icon>price_change</mat-icon>
                  Modifier
                </button>
                <button mat-button color="warn" (click)="priceAlert(product)">
                  <mat-icon>notifications</mat-icon>
                  Alerte
                </button>
              </div>
            </div>
          </div>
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
    
    .pricing-rules-card {
      margin-bottom: 24px;
    }
    
    .rules-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 20px;
    }
    
    .rule-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      transition: background-color 0.3s ease;
    }
    
    .rule-item:hover {
      background-color: #e9ecef;
    }
    
    .rule-info {
      flex: 1;
    }
    
    .rule-name {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }
    
    .rule-details {
      display: flex;
      gap: 16px;
      margin-bottom: 8px;
    }
    
    .rule-type {
      background: #e3f2fd;
      color: #1976d2;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.8rem;
    }
    
    .rule-value {
      font-weight: 500;
      color: #333;
    }
    
    .rule-conditions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .condition-tag {
      background: #f3e5f5;
      color: #7b1fa2;
      padding: 2px 6px;
      border-radius: 12px;
      font-size: 0.7rem;
    }
    
    .rule-status {
      text-align: center;
      min-width: 120px;
    }
    
    .rule-price-range {
      font-size: 0.9rem;
      color: #666;
      margin-top: 8px;
    }
    
    .rule-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .add-rule-section {
      text-align: center;
      padding: 20px;
      border-top: 1px solid #e9ecef;
    }
    
    .products-pricing-card {
      margin-bottom: 24px;
    }
    
    .products-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    .product-pricing-item {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      transition: background-color 0.3s ease;
    }
    
    .product-pricing-item:hover {
      background-color: #e9ecef;
    }
    
    .product-info {
      flex: 1;
      min-width: 200px;
    }
    
    .product-name {
      font-weight: 600;
      color: #333;
      margin-bottom: 12px;
    }
    
    .product-prices {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .price-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .price-label {
      font-size: 0.9rem;
      color: #666;
    }
    
    .price-value {
      font-weight: 500;
      font-size: 0.9rem;
    }
    
    .price-value.current {
      color: #1976d2;
    }
    
    .price-value.base {
      color: #666;
    }
    
    .price-value.competitor {
      color: #f57c00;
    }
    
    .pricing-analysis {
      flex: 1;
      max-width: 300px;
      text-align: center;
    }
    
    .margin-info {
      margin-bottom: 16px;
    }
    
    .margin-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #2e7d32;
      margin-bottom: 4px;
    }
    
    .margin-label {
      font-size: 0.8rem;
      color: #666;
    }
    
    .recommendation {
      margin-bottom: 16px;
    }
    
    .recommendation-label {
      font-size: 0.8rem;
      color: #666;
      margin-bottom: 4px;
    }
    
    .recommendation-price {
      font-size: 1.2rem;
      font-weight: 700;
      color: #1976d2;
    }
    
    .price-trend {
      margin-bottom: 16px;
    }
    
    .trend-label {
      font-size: 0.8rem;
      color: #666;
      margin-top: 4px;
    }
    
    .product-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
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
      
      .rule-item {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }
      
      .rule-actions {
        flex-direction: row;
        justify-content: center;
      }
      
      .product-pricing-item {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }
      
      .product-actions {
        flex-direction: row;
        justify-content: center;
      }
    }
  `]
})
export class PricingComponent implements OnInit {
  pricingRules: PricingRule[] = [];
  productsPricing: ProductPricing[] = [];
  
  totalProducts: number = 0;
  averageMargin: number = 0;
  optimizedProducts: number = 0;
  priceAlerts: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPricingData();
  }

  loadPricingData() {
    // Récupérer les données de prix depuis le backend
    this.http.get<any>('/api/pricing').subscribe({
      next: (data) => {
        // Charger les règles de prix
        this.pricingRules = (data.rules || []).map((rule: any) => ({
          ...rule,
          conditions: rule.conditions || [],
          isActive: rule.isActive !== undefined ? rule.isActive : true,
          lastUpdated: rule.lastUpdated || new Date().toISOString().split('T')[0]
        }));

        // Charger les prix des produits
        this.productsPricing = (data.products || []).map((product: any) => ({
          ...product,
          priceHistory: product.priceHistory || [],
          margin: product.margin || 0,
          competitorPrice: product.competitorPrice || product.currentPrice,
          recommendedPrice: product.recommendedPrice || product.currentPrice
        }));
        
        this.calculateMetrics();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des données de prix:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackPricingData();
      }
    });
  }

  loadFallbackPricingData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.pricingRules = [
      {
        id: 1,
        name: 'Marge Standard',
        type: 'percentage',
        value: 25,
        minPrice: 10,
        maxPrice: 1000,
        conditions: ['Tous produits', 'Stock > 0'],
        isActive: true,
        lastUpdated: '2024-01-15'
      }
    ];

    this.productsPricing = [
      {
        id: 1,
        name: 'Laptop Gaming Pro',
        currentPrice: 1299.99,
        basePrice: 1000.00,
        margin: 30,
        competitorPrice: 1199.99,
        recommendedPrice: 1249.99,
        priceHistory: [
          { date: '2024-01-15', price: 1299.99, reason: 'Mise à jour concurrentielle' },
          { date: '2024-01-10', price: 1249.99, reason: 'Ajustement marge' }
        ]
      }
    ];

    this.calculateMetrics();
  }

  calculateMetrics() {
    this.totalProducts = this.productsPricing.length;
    this.averageMargin = Math.round(
      this.productsPricing.reduce((sum, product) => sum + product.margin, 0) / this.totalProducts
    );
    this.optimizedProducts = this.productsPricing.filter(
      product => Math.abs(product.currentPrice - product.recommendedPrice) < 10
    ).length;
    this.priceAlerts = this.productsPricing.filter(
      product => product.currentPrice < product.basePrice * 0.8 || product.currentPrice > product.basePrice * 1.5
    ).length;
  }

  getRuleTypeLabel(type: string): string {
    switch (type) {
      case 'percentage': return 'Pourcentage';
      case 'fixed': return 'Montant Fixe';
      case 'dynamic': return 'Dynamique';
      default: return type;
    }
  }

  getRuleValueLabel(type: string, value: number): string {
    switch (type) {
      case 'percentage': return `${value > 0 ? '+' : ''}${value}%`;
      case 'fixed': return `€${value > 0 ? '+' : ''}${value}`;
      case 'dynamic': return 'IA';
      default: return value.toString();
    }
  }

  getPriceTrend(currentPrice: number, recommendedPrice: number): number {
    const difference = ((currentPrice - recommendedPrice) / recommendedPrice) * 100;
    return Math.min(Math.max(difference + 50, 0), 100);
  }

  getPriceTrendColor(currentPrice: number, recommendedPrice: number): string {
    const difference = Math.abs(currentPrice - recommendedPrice) / recommendedPrice;
    if (difference < 0.05) return 'primary';
    if (difference < 0.15) return 'accent';
    return 'warn';
  }

  getPriceTrendLabel(currentPrice: number, recommendedPrice: number): string {
    const difference = currentPrice - recommendedPrice;
    if (Math.abs(difference) < 5) return 'Prix optimal';
    if (difference > 0) return 'Prix élevé';
    return 'Prix bas';
  }

  bulkPriceUpdate() {
    // TODO: Implémenter la mise à jour en lot
    console.log('Mise à jour des prix en lot');
  }

  analyzeCompetition() {
    // TODO: Implémenter l'analyse concurrentielle
    console.log('Analyse concurrentielle');
  }

  priceOptimization() {
    // TODO: Implémenter l'optimisation IA
    console.log('Optimisation IA des prix');
  }

  addNewRule() {
    // TODO: Implémenter l'ajout de règle
    console.log('Ajouter une nouvelle règle');
  }

  editRule(rule: PricingRule) {
    // TODO: Implémenter la modification de règle
    console.log('Modifier la règle:', rule.id);
  }

  toggleRule(rule: PricingRule) {
    // TODO: Implémenter l'activation/désactivation
    console.log('Basculer la règle:', rule.id);
  }

  viewPriceHistory(product: ProductPricing) {
    // TODO: Implémenter la vue de l'historique
    console.log('Voir l\'historique des prix pour:', product.name);
  }

  updatePrice(product: ProductPricing) {
    // TODO: Implémenter la modification de prix
    console.log('Modifier le prix pour:', product.name);
  }

  priceAlert(product: ProductPricing) {
    // TODO: Implémenter l'alerte de prix
    console.log('Alerte de prix pour:', product.name);
  }
}



