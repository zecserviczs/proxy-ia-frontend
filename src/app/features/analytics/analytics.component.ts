import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface AnalyticsReport {
  id: number;
  title: string;
  description: string;
  date: string;
  type: 'sales' | 'inventory' | 'customer' | 'financial';
  status: 'completed' | 'processing' | 'scheduled';
  priority: 'high' | 'medium' | 'low';
}

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    HttpClientModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="analytics-container">
      <!-- Header -->
      <div class="analytics-header">
        <h1 class="page-title">
          <mat-icon>analytics</mat-icon>
          Rapports Analytiques
        </h1>
        <p class="page-subtitle">Analysez vos performances et prenez des décisions éclairées</p>
      </div>

      <!-- Métriques principales -->
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-icon">💰</div>
          <div class="metric-content">
            <div class="metric-value">€24,580</div>
            <div class="metric-label">Chiffre d'Affaires</div>
            <div class="metric-change positive">+12.5%</div>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">📋</div>
          <div class="metric-content">
            <div class="metric-value">156</div>
            <div class="metric-label">Commandes</div>
            <div class="metric-change positive">+8.2%</div>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">👥</div>
          <div class="metric-content">
            <div class="metric-value">1,247</div>
            <div class="metric-label">Clients</div>
            <div class="metric-change positive">+15.3%</div>
          </div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">📦</div>
          <div class="metric-content">
            <div class="metric-value">892</div>
            <div class="metric-label">Produits</div>
            <div class="metric-change neutral">Stable</div>
          </div>
        </div>
      </div>

      <!-- Rapports -->
      <div class="reports-section">
        <h2>Rapports Disponibles</h2>
        <div class="reports-grid">
          <div class="report-card" *ngFor="let report of reports" [class]="'priority-' + report.priority">
            <div class="report-header">
              <div class="report-icon">
                <mat-icon>{{ getReportIcon(report.type) }}</mat-icon>
              </div>
              <div class="report-status">
                <mat-chip [color]="getStatusColor(report.status)">
                  {{ getStatusLabel(report.status) }}
                </mat-chip>
              </div>
            </div>
            
            <div class="report-content">
              <h3 class="report-title">{{ report.title }}</h3>
              <p class="report-description">{{ report.description }}</p>
              <div class="report-meta">
                <span class="report-date">{{ report.date | date:'shortDate' }}</span>
                <span class="report-type">{{ getTypeLabel(report.type) }}</span>
              </div>
            </div>
            
            <div class="report-actions">
              <button mat-button color="primary">
                <mat-icon>visibility</mat-icon>
                Voir
              </button>
              <button mat-button color="accent">
                <mat-icon>download</mat-icon>
                Télécharger
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </app-navigation>
  `,
  styles: [`
    .analytics-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 24px;
    }

    .analytics-header {
      text-align: center;
      margin-bottom: 32px;
      color: white;
    }

    .page-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0 0 8px 0;
    }

    .page-title mat-icon {
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .page-subtitle {
      font-size: 1.1rem;
      margin: 0;
      opacity: 0.9;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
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
      transition: transform 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-4px);
    }

    .metric-icon {
      font-size: 2.5rem;
      min-width: 50px;
    }

    .metric-content {
      flex: 1;
    }

    .metric-value {
      font-size: 1.8rem;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 4px;
    }

    .metric-label {
      font-size: 0.9rem;
      color: #718096;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .metric-change {
      font-size: 0.9rem;
      font-weight: 600;
    }

    .metric-change.positive {
      color: #38a169;
    }

    .metric-change.negative {
      color: #e53e3e;
    }

    .metric-change.neutral {
      color: #718096;
    }

    .reports-section {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 20px;
      padding: 32px;
      backdrop-filter: blur(10px);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .reports-section h2 {
      font-size: 1.8rem;
      color: #2d3748;
      margin: 0 0 24px 0;
      text-align: center;
    }

    .reports-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
    }

    .report-card {
      background: #f8fafc;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e2e8f0;
      transition: all 0.3s ease;
    }

    .report-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .report-card.priority-high {
      border-left: 4px solid #e53e3e;
    }

    .report-card.priority-medium {
      border-left: 4px solid #ed8936;
    }

    .report-card.priority-low {
      border-left: 4px solid #38a169;
    }

    .report-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .report-icon mat-icon {
      color: #667eea;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }

    .report-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #2d3748;
      margin: 0 0 8px 0;
    }

    .report-description {
      color: #64748b;
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 16px;
    }

    .report-meta {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
      font-size: 0.8rem;
      color: #718096;
    }

    .report-actions {
      display: flex;
      gap: 8px;
    }

    @media (max-width: 768px) {
      .analytics-container {
        padding: 16px;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .metrics-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      
      .reports-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AnalyticsComponent implements OnInit {
  reports: AnalyticsReport[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadAnalyticsData();
  }

  loadAnalyticsData() {
    // Récupérer les données analytiques depuis le backend
    this.http.get<any>('/api/analytics').subscribe({
      next: (data) => {
        // Charger les rapports
        this.reports = (data.reports || []).map((report: any) => ({
          ...report,
          type: report.type || 'sales',
          status: report.status || 'completed',
          priority: report.priority || 'medium'
        }));
      },
      error: (error) => {
        console.error('Erreur lors du chargement des données analytiques:', error);
        // En cas d'erreur, utiliser des données de fallback
        this.loadFallbackAnalyticsData();
      }
    });
  }

  loadFallbackAnalyticsData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.reports = [
      {
        id: 1,
        title: 'Rapport de Ventes Mensuel',
        description: 'Analyse complète des performances de vente du mois de janvier',
        date: '2024-01-15',
        type: 'sales',
        status: 'completed',
        priority: 'high'
      },
      {
        id: 2,
        title: 'Analyse de l\'Inventaire',
        description: 'État des stocks et recommandations de réapprovisionnement',
        date: '2024-01-14',
        type: 'inventory',
        status: 'completed',
        priority: 'medium'
      },
      {
        id: 3,
        title: 'Rapport Client',
        description: 'Analyse du comportement client et de la satisfaction',
        date: '2024-01-13',
        type: 'customer',
        status: 'processing',
        priority: 'low'
      },
      {
        id: 4,
        title: 'Analyse Financière',
        description: 'Rapport de rentabilité et analyse des marges',
        date: '2024-01-12',
        type: 'financial',
        status: 'scheduled',
        priority: 'medium'
      }
    ];
  }

  getReportIcon(type: string): string {
    switch (type) {
      case 'sales': return 'trending_up';
      case 'inventory': return 'inventory';
      case 'customer': return 'people';
      case 'financial': return 'account_balance';
      default: return 'description';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'completed': return 'primary';
      case 'processing': return 'accent';
      case 'scheduled': return 'default';
      default: return 'default';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'completed': return 'Terminé';
      case 'processing': return 'En cours';
      case 'scheduled': return 'Planifié';
      default: return status;
    }
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'sales': return 'Ventes';
      case 'inventory': return 'Inventaire';
      case 'customer': return 'Clients';
      case 'financial': return 'Financier';
      default: return type;
    }
  }
}
