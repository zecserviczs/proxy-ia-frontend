import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  priority: 'low' | 'medium' | 'high';
  read: boolean;
  timestamp: Date;
  actionUrl?: string;
  actionLabel?: string;
}

@Component({
  selector: 'app-notification-center',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatListModule,
    MatBadgeModule,
    HttpClientModule
  ],
  template: `
    <div class="notification-center">
      <!-- En-tête avec compteur -->
      <div class="notification-header">
        <div class="header-content">
          <div class="header-title">
            <mat-icon>notifications</mat-icon>
            <span>Centre de Notifications</span>
          </div>
          <div class="notification-count">
            <mat-badge [content]="unreadCount" color="warn">
              <mat-icon>notifications_active</mat-icon>
            </mat-badge>
          </div>
        </div>
        
        <div class="header-actions">
          <button mat-button color="primary" (click)="markAllAsRead()">
            <mat-icon>done_all</mat-icon>
            Tout marquer comme lu
          </button>
          <button mat-button color="warn" (click)="clearAll()">
            <mat-icon>clear_all</mat-icon>
            Tout effacer
          </button>
        </div>
      </div>

      <!-- Filtres de notification -->
      <div class="notification-filters">
        <mat-chip 
          *ngFor="let filter of filters" 
          [selected]="selectedFilter === filter.value"
          [color]="selectedFilter === filter.value ? 'primary' : 'default'"
          (click)="setFilter(filter.value)"
          class="filter-chip">
          {{ filter.label }}
          <span class="filter-count" *ngIf="filter.count > 0">({{ filter.count }})</span>
        </mat-chip>
      </div>

      <!-- Liste des notifications -->
      <div class="notifications-list">
        <ng-container *ngIf="filteredNotifications.length > 0; else emptyState">
          <mat-card *ngFor="let notification of filteredNotifications" 
                    class="notification-card"
                    [class.unread]="!notification.read"
                    [class.high-priority]="notification.priority === 'high'">
            
            <mat-card-content>
              <div class="notification-content">
                <div class="notification-icon">
                  <mat-icon [class]="getNotificationIconClass(notification.type)">
                    {{ getNotificationIcon(notification.type) }}
                  </mat-icon>
                </div>
                
                <div class="notification-details">
                  <div class="notification-title">{{ notification.title }}</div>
                  <div class="notification-message">{{ notification.message }}</div>
                  <div class="notification-meta">
                    <span class="notification-time">{{ notification.timestamp | date:'short' }}</span>
                    <span class="notification-priority" 
                          [class]="'priority-' + notification.priority">
                      {{ getPriorityLabel(notification.priority) }}
                    </span>
                  </div>
                </div>
                
                <div class="notification-actions">
                  <button *ngIf="!notification.read" 
                          mat-icon-button 
                          color="primary"
                          (click)="markAsRead(notification.id)"
                          class="read-button">
                    <mat-icon>check</mat-icon>
                  </button>
                  
                  <button mat-icon-button 
                          color="warn"
                          (click)="deleteNotification(notification.id)"
                          class="delete-button">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </div>
              
              <!-- Actions de notification -->
              <div class="notification-actions-row" *ngIf="notification.actionUrl">
                <button mat-button 
                        color="primary"
                        (click)="executeAction(notification)"
                        class="action-button">
                  <mat-icon>play_arrow</mat-icon>
                  {{ notification.actionLabel || 'Exécuter' }}
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </ng-container>
        
        <ng-template #emptyState>
          <div class="empty-state">
            <div class="empty-icon">🔔</div>
            <h3>Aucune notification</h3>
            <p>Vous êtes à jour ! Aucune nouvelle notification pour le moment.</p>
          </div>
        </ng-template>
      </div>

      <!-- Statistiques des notifications -->
      <div class="notification-stats">
        <mat-card>
          <mat-card-content>
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-value">{{ totalCount }}</div>
                <div class="stat-label">Total</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ unreadCount }}</div>
                <div class="stat-label">Non lues</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ highPriorityCount }}</div>
                <div class="stat-label">Priorité haute</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ todayCount }}</div>
                <div class="stat-label">Aujourd'hui</div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .notification-center {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .notification-header {
      margin-bottom: 24px;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .header-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.5rem;
      font-weight: 600;
      color: #333;
    }

    .notification-count {
      display: flex;
      align-items: center;
    }

    .header-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .notification-filters {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }

    .filter-chip {
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .filter-chip:hover {
      transform: translateY(-2px);
    }

    .filter-count {
      margin-left: 4px;
      opacity: 0.8;
    }

    .notifications-list {
      margin-bottom: 24px;
    }

    .notification-card {
      margin-bottom: 16px;
      transition: all 0.3s ease;
      border-left: 4px solid transparent;
    }

    .notification-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .notification-card.unread {
      background: #f8f9fa;
      border-left-color: #1976d2;
    }

    .notification-card.high-priority {
      border-left-color: #f44336;
    }

    .notification-content {
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .notification-icon {
      flex-shrink: 0;
    }

    .notification-icon mat-icon {
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .notification-icon .info { color: #2196f3; }
    .notification-icon .success { color: #4caf50; }
    .notification-icon .warning { color: #ff9800; }
    .notification-icon .error { color: #f44336; }

    .notification-details {
      flex: 1;
      min-width: 0;
    }

    .notification-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
      font-size: 1.1rem;
    }

    .notification-message {
      color: #666;
      margin-bottom: 12px;
      line-height: 1.4;
    }

    .notification-meta {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .notification-time {
      font-size: 0.9rem;
      color: #999;
    }

    .notification-priority {
      font-size: 0.8rem;
      padding: 2px 8px;
      border-radius: 12px;
      font-weight: 500;
    }

    .priority-low {
      background: #e8f5e8;
      color: #2e7d32;
    }

    .priority-medium {
      background: #fff3e0;
      color: #f57c00;
    }

    .priority-high {
      background: #ffebee;
      color: #c62828;
    }

    .notification-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .notification-actions-row {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid #e0e0e0;
    }

    .action-button {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .notification-stats {
      margin-top: 32px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
    }

    .stat-item {
      text-align: center;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      transition: transform 0.3s ease;
    }

    .stat-item:hover {
      transform: translateY(-2px);
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: #1976d2;
      margin-bottom: 8px;
    }

    .stat-label {
      color: #666;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .notification-center {
        padding: 16px;
      }

      .header-actions {
        flex-direction: column;
        align-items: stretch;
      }

      .notification-content {
        flex-direction: column;
        gap: 12px;
      }

      .notification-actions {
        flex-direction: row;
        justify-content: center;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }

      .notification-filters {
        justify-content: center;
      }
    }
  `]
})
export class NotificationCenterComponent implements OnInit {
  notifications: Notification[] = [];
  selectedFilter: string = 'all';
  unreadCount: number = 0;
  totalCount: number = 0;
  highPriorityCount: number = 0;
  todayCount: number = 0;

  filters = [
    { value: 'all', label: 'Toutes', count: 0 },
    { value: 'unread', label: 'Non lues', count: 0 },
    { value: 'high', label: 'Priorité haute', count: 0 },
    { value: 'today', label: 'Aujourd\'hui', count: 0 }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    // Simulation de données de notifications
    this.notifications = [
      {
        id: '1',
        title: 'Stock Faible',
        message: 'Le produit "Laptop Gaming Pro" est en rupture de stock. Veuillez commander de nouveaux exemplaires.',
        type: 'warning',
        priority: 'high',
        read: false,
        timestamp: new Date('2024-01-15T10:30:00'),
        actionUrl: '/inventory',
        actionLabel: 'Vérifier l\'inventaire'
      },
      {
        id: '2',
        title: 'Nouvelle Commande',
        message: 'Une nouvelle commande a été reçue pour un montant de 1,299.99€.',
        type: 'success',
        priority: 'medium',
        read: false,
        timestamp: new Date('2024-01-15T09:15:00'),
        actionUrl: '/orders',
        actionLabel: 'Voir la commande'
      },
      {
        id: '3',
        title: 'Mise à Jour IA',
        message: 'Le modèle de prédiction des ventes a été mis à jour avec de nouvelles données.',
        type: 'info',
        priority: 'low',
        read: true,
        timestamp: new Date('2024-01-15T08:00:00')
      },
      {
        id: '4',
        title: 'Synchronisation',
        message: 'La synchronisation des données avec le serveur a été effectuée avec succès.',
        type: 'success',
        priority: 'low',
        read: true,
        timestamp: new Date('2024-01-14T16:30:00')
      },
      {
        id: '5',
        title: 'Erreur Système',
        message: 'Une erreur est survenue lors de la génération du rapport de ventes.',
        type: 'error',
        priority: 'high',
        read: false,
        timestamp: new Date('2024-01-14T14:20:00'),
        actionUrl: '/analytics',
        actionLabel: 'Régénérer le rapport'
      }
    ];

    this.updateCounts();
    this.updateFilterCounts();
  }

  updateCounts() {
    this.totalCount = this.notifications.length;
    this.unreadCount = this.notifications.filter(n => !n.read).length;
    this.highPriorityCount = this.notifications.filter(n => n.priority === 'high').length;
    this.todayCount = this.notifications.filter(n => {
      const today = new Date();
      const notificationDate = new Date(n.timestamp);
      return notificationDate.toDateString() === today.toDateString();
    }).length;
  }

  updateFilterCounts() {
    this.filters[0].count = this.totalCount;
    this.filters[1].count = this.unreadCount;
    this.filters[2].count = this.highPriorityCount;
    this.filters[3].count = this.todayCount;
  }

  get filteredNotifications(): Notification[] {
    switch (this.selectedFilter) {
      case 'unread':
        return this.notifications.filter(n => !n.read);
      case 'high':
        return this.notifications.filter(n => n.priority === 'high');
      case 'today':
        return this.notifications.filter(n => {
          const today = new Date();
          const notificationDate = new Date(n.timestamp);
          return notificationDate.toDateString() === today.toDateString();
        });
      default:
        return this.notifications;
    }
  }

  setFilter(filter: string) {
    this.selectedFilter = filter;
  }

  markAsRead(notificationId: string) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.updateCounts();
      this.updateFilterCounts();
    }
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
    this.updateCounts();
    this.updateFilterCounts();
  }

  deleteNotification(notificationId: string) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.updateCounts();
    this.updateFilterCounts();
  }

  clearAll() {
    if (confirm('Êtes-vous sûr de vouloir effacer toutes les notifications ?')) {
      this.notifications = [];
      this.updateCounts();
      this.updateFilterCounts();
    }
  }

  executeAction(notification: Notification) {
    if (notification.actionUrl) {
      console.log('Exécution de l\'action:', notification.actionUrl);
      // TODO: Implémenter la navigation ou l'action
    }
  }

  getNotificationIcon(type: string): string {
    switch (type) {
      case 'info': return 'info';
      case 'success': return 'check_circle';
      case 'warning': return 'warning';
      case 'error': return 'error';
      default: return 'notifications';
    }
  }

  getNotificationIconClass(type: string): string {
    return type;
  }

  getPriorityLabel(priority: string): string {
    switch (priority) {
      case 'low': return 'Basse';
      case 'medium': return 'Moyenne';
      case 'high': return 'Haute';
      default: return priority;
    }
  }
}
