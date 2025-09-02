import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface DashboardMetric {
  title: string;
  value: string | number;
  change: number;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}

interface SalesData {
  month: string;
  sales: number;
  revenue: number;
}

interface TopProduct {
  name: string;
  sales: number;
  revenue: number;
  growth: number;
  image: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatChipsModule,
    MatProgressBarModule,
    RouterModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="dashboard-container">
      <!-- Header avec métriques principales -->
      <div class="dashboard-header">
        <div class="header-content">
          <div class="welcome-section">
            <h1 class="welcome-title">Bonjour, 👋</h1>
            <p class="welcome-subtitle">Voici un aperçu de votre activité aujourd'hui</p>
            <div class="date-info">
              <mat-icon>today</mat-icon>
              <span>{{ currentDate | date:'EEEE d MMMM yyyy' }}</span>
            </div>
          </div>
          <div class="quick-actions">
            <button mat-raised-button color="primary" class="action-btn">
              <mat-icon>add</mat-icon>
              Nouvelle Vente
            </button>
            <button mat-raised-button color="accent" class="action-btn">
              <mat-icon>inventory</mat-icon>
              Vérifier Stock
            </button>
          </div>
        </div>
      </div>

      <!-- Métriques principales -->
      <div class="metrics-grid">
        <div class="metric-card" *ngFor="let metric of mainMetrics" [style.border-left-color]="metric.color">
          <div class="metric-icon" [style.background-color]="metric.color">
            <mat-icon>{{ metric.icon }}</mat-icon>
          </div>
          <div class="metric-content">
            <div class="metric-title">{{ metric.title }}</div>
            <div class="metric-value">{{ metric.value }}</div>
            <div class="metric-change" [class]="'change-' + metric.changeType">
              <mat-icon>{{ getChangeIcon(metric.changeType) }}</mat-icon>
              <span>{{ metric.change }}%</span>
              <span class="change-period">vs hier</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Contenu principal du dashboard -->
      <div class="dashboard-content">
        <div class="content-grid">
          <!-- Graphique des ventes -->
          <div class="chart-section">
            <mat-card class="chart-card">
              <mat-card-header>
                <mat-card-title>
                  <mat-icon>trending_up</mat-icon>
                  Évolution des Ventes
                </mat-card-title>
                <mat-card-subtitle>Derniers 6 mois</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <div class="chart-container">
                  <div class="chart-bars">
                    <div class="chart-bar" *ngFor="let data of salesData" 
                         [style.height]="getBarHeight(data.sales) + '%'"
                         [style.background]="getBarColor(data.sales)">
                      <div class="bar-tooltip">
                        <div class="tooltip-month">{{ data.month }}</div>
                        <div class="tooltip-sales">{{ data.sales }} ventes</div>
                        <div class="tooltip-revenue">€{{ data.revenue | number:'1.0-0' }}</div>
                      </div>
                    </div>
                  </div>
                  <div class="chart-labels">
                    <span *ngFor="let data of salesData">{{ data.month }}</span>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>

          <!-- Produits populaires avec design amélioré -->
          <div class="products-section">
            <mat-card class="products-card">
              <mat-card-header>
                <mat-card-title>
                  <mat-icon>star</mat-icon>
                  Produits Populaires
                </mat-card-title>
                <mat-card-subtitle>Top 5 des ventes</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <div class="products-list">
                  <div class="product-item" *ngFor="let product of topProducts; let i = index" 
                       [class]="'product-rank-' + (i + 1)">
                    <div class="product-rank-badge">
                      <div class="rank-number">{{ i + 1 }}</div>
                      <div class="rank-crown" *ngIf="i === 0">👑</div>
                    </div>
                    <div class="product-image-container">
                      <div class="product-image">{{ product.image }}</div>
                    </div>
                    <div class="product-info">
                      <div class="product-name">{{ product.name }}</div>
                      <div class="product-category">Électronique</div>
                      <div class="product-stats">
                        <div class="stat-badge sales">
                          <mat-icon>shopping_cart</mat-icon>
                          <span>{{ product.sales }}</span>
                        </div>
                        <div class="stat-badge revenue">
                          <mat-icon>euro</mat-icon>
                          <span>{{ product.revenue | number:'1.0-0' }}</span>
                        </div>
                      </div>
                    </div>
                    <div class="product-growth-container">
                      <div class="growth-indicator" [class]="product.growth > 0 ? 'positive' : 'negative'">
                        <mat-icon>{{ product.growth > 0 ? 'trending_up' : 'trending_down' }}</mat-icon>
                        <span class="growth-value">{{ product.growth > 0 ? '+' : '' }}{{ product.growth }}%</span>
                      </div>
                      <div class="growth-label">vs mois dernier</div>
                    </div>
                  </div>
                </div>
                
                <!-- Résumé des produits -->
                <div class="products-summary">
                  <div class="summary-item">
                    <div class="summary-icon">📊</div>
                    <div class="summary-content">
                      <div class="summary-value">{{ getTotalSales() }}</div>
                      <div class="summary-label">Ventes totales</div>
                    </div>
                  </div>
                  <div class="summary-item">
                    <div class="summary-icon">💰</div>
                    <div class="summary-content">
                      <div class="summary-value">€{{ getTotalRevenue() | number:'1.0-0' }}</div>
                      <div class="summary-label">Revenus totaux</div>
                    </div>
                  </div>
                  <div class="summary-item">
                    <div class="summary-icon">📈</div>
                    <div class="summary-content">
                      <div class="summary-value">{{ getAverageGrowth() }}%</div>
                      <div class="summary-label">Croissance moyenne</div>
                    </div>
                  </div>
                </div>
              </mat-card-content>
            </mat-card>
          </div>

          <!-- Navigation rapide -->
          <div class="navigation-section">
            <mat-card class="navigation-card">
              <mat-card-header>
                <mat-card-title>
                  <mat-icon>dashboard</mat-icon>
                  Navigation Rapide
                </mat-card-title>
                <mat-card-subtitle>Accès direct aux fonctionnalités</mat-card-subtitle>
              </mat-card-header>
              <mat-card-content>
                <div class="nav-grid">
                  <button mat-button class="nav-item" [routerLink]="['/products']">
                    <mat-icon>inventory</mat-icon>
                    <span>Produits</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/inventory']">
                    <mat-icon>store</mat-icon>
                    <span>Inventaire</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/sales']">
                    <mat-icon>point_of_sale</mat-icon>
                    <span>Ventes</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/orders']">
                    <mat-icon>shopping_cart</mat-icon>
                    <span>Commandes</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/purchase-orders']">
                    <mat-icon>local_shipping</mat-icon>
                    <span>Fournisseurs</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/pricing']">
                    <mat-icon>euro</mat-icon>
                    <span>Prix</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/analytics']">
                    <mat-icon>analytics</mat-icon>
                    <span>Analytique</span>
                  </button>
                  <button mat-button class="nav-item" [routerLink]="['/assistant']">
                    <mat-icon>smart_toy</mat-icon>
                    <span>Assistant IA</span>
                  </button>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </div>
      </div>
    </app-navigation>
  `,
  styles: [`
    .dashboard-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 24px;
    }

    .dashboard-header {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 20px;
      padding: 32px;
      margin-bottom: 32px;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 24px;
    }

    .welcome-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2d3748;
      margin: 0 0 8px 0;
    }

    .welcome-subtitle {
      font-size: 1.1rem;
      color: #718096;
      margin: 0 0 16px 0;
    }

    .date-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #4a5568;
      font-size: 0.9rem;
    }

    .quick-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .action-btn {
      padding: 12px 24px;
      border-radius: 12px;
      font-weight: 600;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .metric-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      border-left: 4px solid;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }

    .metric-icon {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .metric-icon mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .metric-content {
      flex: 1;
    }

    .metric-title {
      font-size: 0.9rem;
      color: #718096;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .metric-value {
      font-size: 2rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 8px;
    }

    .metric-change {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .change-positive {
      color: #38a169;
    }

    .change-negative {
      color: #e53e3e;
    }

    .change-neutral {
      color: #718096;
    }

    .change-period {
      font-weight: 400;
      color: #a0aec0;
    }

    .dashboard-content {
      margin-top: 32px;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 24px;
    }

    .chart-section {
      grid-column: 1;
    }

    .products-section {
      grid-column: 2;
      grid-row: 1 / 3;
    }

    .navigation-section {
      grid-column: 1;
    }

    .chart-card, .products-card, .navigation-card {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      height: 100%;
    }

    .chart-container {
      height: 300px;
      position: relative;
      margin-top: 20px;
    }

    .chart-bars {
      display: flex;
      align-items: end;
      justify-content: space-around;
      height: 200px;
      gap: 8px;
      padding: 0 20px;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
      border-radius: 8px 8px 0 0;
      position: relative;
      min-width: 40px;
      transition: all 0.3s ease;
    }

    .chart-bar:hover {
      transform: scaleY(1.05);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    }

    .bar-tooltip {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      background: #2d3748;
      color: white;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.8rem;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      z-index: 10;
    }

    .chart-bar:hover .bar-tooltip {
      opacity: 1;
    }

    .tooltip-month {
      font-weight: 600;
      margin-bottom: 4px;
    }

    .tooltip-sales, .tooltip-revenue {
      color: #e2e8f0;
    }

    .chart-labels {
      display: flex;
      justify-content: space-around;
      margin-top: 16px;
      font-size: 0.8rem;
      color: #718096;
      font-weight: 500;
    }

    /* Design amélioré des produits */
    .products-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 24px;
    }

    .product-item {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 16px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 20px;
      transition: all 0.3s ease;
      border: 1px solid #e2e8f0;
      position: relative;
      overflow: hidden;
    }

    .product-item::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #667eea, #764ba2);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .product-item:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
      border-color: #cbd5e1;
    }

    .product-item:hover::before {
      opacity: 1;
    }

    .product-rank-1 {
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      border-color: #f59e0b;
    }

    .product-rank-2 {
      background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
      border-color: #6366f1;
    }

    .product-rank-3 {
      background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
      border-color: #ec4899;
    }

    .product-rank-badge {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .rank-number {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .rank-crown {
      font-size: 1.2rem;
      animation: bounce 2s infinite;
    }

    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-5px); }
      60% { transform: translateY(-3px); }
    }

    .product-image-container {
      position: relative;
      overflow: hidden;
      border-radius: 12px;
      background: white;
      padding: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .product-image {
      font-size: 2.5rem;
      min-width: 50px;
      text-align: center;
      transition: transform 0.3s ease;
    }

    .product-item:hover .product-image {
      transform: scale(1.1);
    }

    .product-info {
      flex: 1;
      min-width: 0;
    }

    .product-name {
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 6px;
      font-size: 1rem;
      line-height: 1.3;
    }

    .product-category {
      color: #64748b;
      font-size: 0.8rem;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .product-stats {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .stat-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      color: white;
    }

    .stat-badge.sales {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .stat-badge.revenue {
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    }

    .stat-badge mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .product-growth-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      min-width: 80px;
    }

    .growth-indicator {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 8px 12px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.9rem;
      color: white;
    }

    .growth-indicator.positive {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .growth-indicator.negative {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    }

    .growth-value {
      font-size: 0.8rem;
    }

    .growth-label {
      font-size: 0.7rem;
      color: #64748b;
      text-align: center;
      line-height: 1.2;
    }

    /* Résumé des produits */
    .products-summary {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      padding: 20px;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }

    .summary-item {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: center;
    }

    .summary-icon {
      font-size: 1.5rem;
      min-width: 40px;
    }

    .summary-content {
      flex: 1;
    }

    .summary-value {
      font-weight: 700;
      color: #1e293b;
      font-size: 1.1rem;
      margin-bottom: 4px;
    }

    .summary-label {
      font-size: 0.8rem;
      color: #64748b;
      line-height: 1.2;
    }

    .nav-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 16px;
    }

    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 20px 16px;
      border-radius: 12px;
      transition: all 0.3s ease;
      text-align: center;
      min-height: 100px;
    }

    .nav-item:hover {
      background: #f7fafc;
      transform: translateY(-2px);
    }

    .nav-item mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #667eea;
    }

    .nav-item span {
      font-weight: 500;
      color: #2d3748;
      font-size: 0.9rem;
    }

    @media (max-width: 1200px) {
      .content-grid {
        grid-template-columns: 1fr;
      }
      
      .products-section {
        grid-column: 1;
        grid-row: auto;
      }
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 16px;
      }
      
      .dashboard-header {
        padding: 24px;
      }
      
      .header-content {
        flex-direction: column;
        align-items: stretch;
      }
      
      .welcome-title {
        font-size: 2rem;
      }
      
      .metrics-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      
      .metric-card {
        padding: 20px;
      }
      
      .chart-container {
        height: 250px;
      }
      
      .nav-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .product-item {
        flex-direction: column;
        text-align: center;
        gap: 16px;
      }

      .product-stats {
        justify-content: center;
      }

      .products-summary {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentDate = new Date();
  
  mainMetrics: DashboardMetric[] = [
    {
      title: 'Chiffre d\'Affaires',
      value: '€24,580',
      change: 12.5,
      changeType: 'positive',
      icon: 'euro',
      color: '#38a169'
    },
    {
      title: 'Commandes',
      value: '156',
      change: 8.2,
      changeType: 'positive',
      icon: 'shopping_cart',
      color: '#667eea'
    },
    {
      title: 'Produits Vendus',
      value: '892',
      change: -2.1,
      changeType: 'negative',
      icon: 'inventory',
      color: '#ed8936'
    },
    {
      title: 'Clients Actifs',
      value: '1,247',
      change: 15.3,
      changeType: 'positive',
      icon: 'people',
      color: '#9f7aea'
    }
  ];

  salesData: SalesData[] = [
    { month: 'Jan', sales: 45, revenue: 12500 },
    { month: 'Fév', sales: 52, revenue: 14200 },
    { month: 'Mar', sales: 48, revenue: 13100 },
    { month: 'Avr', sales: 61, revenue: 16800 },
    { month: 'Mai', sales: 58, revenue: 15900 },
    { month: 'Juin', sales: 67, revenue: 18200 }
  ];

  topProducts: TopProduct[] = [
    { name: 'Laptop Gaming Pro', sales: 45, revenue: 12500, growth: 23, image: '💻' },
    { name: 'Smartphone Galaxy S24', sales: 38, revenue: 9800, growth: 18, image: '📱' },
    { name: 'Écouteurs Sans Fil', sales: 67, revenue: 3200, growth: -5, image: '🎧' },
    { name: 'Tablette Pro', sales: 29, revenue: 7800, growth: 12, image: '📱' },
    { name: 'Souris Gaming', sales: 52, revenue: 2100, growth: 31, image: '🖱️' }
  ];

  ngOnInit() {
    // Mise à jour automatique de la date
    setInterval(() => {
      this.currentDate = new Date();
    }, 60000); // Mise à jour toutes les minutes
  }

  getChangeIcon(changeType: string): string {
    switch (changeType) {
      case 'positive': return 'trending_up';
      case 'negative': return 'trending_down';
      default: return 'trending_flat';
    }
  }

  getBarHeight(sales: number): number {
    const maxSales = Math.max(...this.salesData.map(d => d.sales));
    return (sales / maxSales) * 100;
  }

  getBarColor(sales: number): string {
    const maxSales = Math.max(...this.salesData.map(d => d.sales));
    const ratio = sales / maxSales;
    if (ratio > 0.8) return 'linear-gradient(180deg, #38a169 0%, #2f855a 100%)';
    if (ratio > 0.6) return 'linear-gradient(180deg, #667eea 0%, #5a67d8 100%)';
    if (ratio > 0.4) return 'linear-gradient(180deg, #ed8936 0%, #dd6b20 100%)';
    return 'linear-gradient(180deg, #e53e3e 0%, #c53030 100%)';
  }

  getTotalSales(): number {
    return this.topProducts.reduce((total, product) => total + product.sales, 0);
  }

  getTotalRevenue(): number {
    return this.topProducts.reduce((total, product) => total + product.revenue, 0);
  }

  getAverageGrowth(): number {
    const totalGrowth = this.topProducts.reduce((total, product) => total + product.growth, 0);
    return Math.round(totalGrowth / this.topProducts.length);
  }
}
