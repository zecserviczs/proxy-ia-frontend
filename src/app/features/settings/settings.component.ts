import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';

interface SettingCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  settings: Setting[];
}

interface Setting {
  id: string;
  name: string;
  description: string;
  type: 'toggle' | 'select' | 'input' | 'button';
  value: any;
  options?: string[];
  action?: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatDividerModule,
    HttpClientModule,
    RouterModule,
    NavigationComponent
  ],
  template: `
    <app-navigation>
      <div class="container">
      <div class="page-header">
        <h1 class="page-title">⚙️ Paramètres</h1>
        <p class="page-subtitle">Configuration de votre application</p>
      </div>
      
      <!-- Actions rapides -->
      <div class="quick-actions">
        <mat-card class="actions-card">
          <mat-card-content>
            <div class="actions-grid">
              <button mat-raised-button color="primary" (click)="saveAllSettings()">
                <mat-icon>save</mat-icon>
                Sauvegarder Tout
              </button>
              <button mat-raised-button color="accent" (click)="resetToDefaults()">
                <mat-icon>restore</mat-icon>
                Restaurer Défauts
              </button>
              <button mat-raised-button color="warn" (click)="exportSettings()">
                <mat-icon>download</mat-icon>
                Exporter
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Catégories de paramètres -->
      <div class="settings-categories">
        <div *ngFor="let category of settingCategories" class="category-section">
          <mat-card class="category-card">
            <mat-card-header>
              <div class="category-header">
                <div class="category-icon">{{ category.icon }}</div>
                <div class="category-info">
                  <mat-card-title>{{ category.title }}</mat-card-title>
                  <mat-card-subtitle>{{ category.description }}</mat-card-subtitle>
                </div>
              </div>
            </mat-card-header>
            
            <mat-card-content>
              <div class="settings-list">
                <div *ngFor="let setting of category.settings" class="setting-item">
                  <div class="setting-info">
                    <div class="setting-name">{{ setting.name }}</div>
                    <div class="setting-description">{{ setting.description }}</div>
                  </div>
                  
                  <div class="setting-control">
                    <!-- Toggle Switch -->
                    <mat-slide-toggle *ngIf="setting.type === 'toggle'"
                                     [(ngModel)]="setting.value"
                                     (change)="onSettingChange(setting)">
                    </mat-slide-toggle>
                    
                    <!-- Select Dropdown -->
                    <mat-select *ngIf="setting.type === 'select'"
                               [(ngModel)]="setting.value"
                               (selectionChange)="onSettingChange(setting)"
                               class="setting-select">
                      <mat-option *ngFor="let option of setting.options" 
                                 [value]="option">
                        {{ option }}
                      </mat-option>
                    </mat-select>
                    
                    <!-- Input Field -->
                    <input *ngIf="setting.type === 'input'"
                           matInput
                           [(ngModel)]="setting.value"
                           (blur)="onSettingChange(setting)"
                           class="setting-input"
                           [placeholder]="setting.name">
                    
                    <!-- Action Button -->
                    <button *ngIf="setting.type === 'button'"
                            mat-button
                            color="primary"
                            (click)="executeSettingAction(setting)"
                            class="setting-button">
                      <mat-icon>play_arrow</mat-icon>
                      Exécuter
                    </button>
                  </div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
      
      <!-- Paramètres avancés -->
      <mat-card class="advanced-settings-card">
        <mat-card-header>
          <mat-card-title>🔧 Paramètres Avancés</mat-card-title>
          <mat-card-subtitle>Configuration technique et développement</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="advanced-settings">
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-name">Mode Développeur</div>
                <div class="setting-description">Active les fonctionnalités de développement et de débogage</div>
              </div>
              <div class="setting-control">
                <mat-slide-toggle [(ngModel)]="developerMode" (change)="toggleDeveloperMode()">
                </mat-slide-toggle>
              </div>
            </div>
            
            <mat-divider></mat-divider>
            
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-name">Logs Détaillés</div>
                <div class="setting-description">Enregistre des informations détaillées pour le débogage</div>
              </div>
              <div class="setting-control">
                <mat-slide-toggle [(ngModel)]="detailedLogs" (change)="toggleDetailedLogs()">
                </mat-slide-toggle>
              </div>
            </div>
            
            <mat-divider></mat-divider>
            
            <div class="setting-item">
              <div class="setting-info">
                <div class="setting-name">API Endpoint</div>
                <div class="setting-description">URL de l'API backend pour la communication</div>
              </div>
              <div class="setting-control">
                <input matInput
                       [(ngModel)]="apiEndpoint"
                       (blur)="updateApiEndpoint()"
                       class="setting-input"
                       placeholder="https://api.example.com">
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
      
      <!-- Informations système -->
      <mat-card class="system-info-card">
        <mat-card-header>
          <mat-card-title>ℹ️ Informations Système</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="system-info-grid">
            <div class="info-item">
              <div class="info-label">Version de l'App</div>
              <div class="info-value">{{ appVersion }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Dernière Mise à Jour</div>
              <div class="info-value">{{ lastUpdate | date:'medium' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Taille du Cache</div>
              <div class="info-value">{{ cacheSize }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Stockage Utilisé</div>
              <div class="info-value">{{ storageUsed }}</div>
            </div>
          </div>
          
          <div class="system-actions">
            <button mat-button color="primary" (click)="clearCache()">
              <mat-icon>clear</mat-icon>
              Vider le Cache
            </button>
            <button mat-button color="accent" (click)="checkForUpdates()">
              <mat-icon>update</mat-icon>
              Vérifier les MAJ
            </button>
            <button mat-button color="warn" (click)="resetApp()">
              <mat-icon>refresh</mat-icon>
              Réinitialiser l'App
            </button>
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
    
    .quick-actions {
      margin-bottom: 32px;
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
    
    .settings-categories {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;
    }
    
    .category-card {
      transition: box-shadow 0.3s ease;
    }
    
    .category-card:hover {
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }
    
    .category-header {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .category-icon {
      font-size: 2.5rem;
      min-width: 60px;
      text-align: center;
    }
    
    .category-info {
      flex: 1;
    }
    
    .settings-list {
      margin-top: 20px;
    }
    
    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
      border-bottom: 1px solid #f0f0f0;
    }
    
    .setting-item:last-child {
      border-bottom: none;
    }
    
    .setting-info {
      flex: 1;
      max-width: 60%;
    }
    
    .setting-name {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }
    
    .setting-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.4;
    }
    
    .setting-control {
      min-width: 120px;
      display: flex;
      justify-content: flex-end;
    }
    
    .setting-select {
      min-width: 150px;
    }
    
    .setting-input {
      min-width: 200px;
      padding: 8px 12px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      font-size: 0.9rem;
    }
    
    .setting-button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .advanced-settings-card {
      margin-bottom: 32px;
    }
    
    .advanced-settings {
      margin-top: 20px;
    }
    
    .system-info-card {
      margin-bottom: 24px;
    }
    
    .system-info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }
    
    .info-item {
      text-align: center;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
    }
    
    .info-label {
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 8px;
    }
    
    .info-value {
      font-weight: 600;
      color: #333;
      font-size: 1.1rem;
    }
    
    .system-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .system-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    @media (max-width: 768px) {
      :host {
        padding: 16px;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .actions-grid {
        grid-template-columns: 1fr;
      }
      
      .setting-item {
        flex-direction: column;
        align-items: stretch;
        gap: 16px;
        text-align: center;
      }
      
      .setting-info {
        max-width: none;
      }
      
      .setting-control {
        justify-content: center;
      }
      
      .system-info-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      
      .system-actions {
        flex-direction: column;
        align-items: center;
      }
    }
  `]
})
export class SettingsComponent implements OnInit {
  settingCategories: SettingCategory[] = [];
  developerMode: boolean = false;
  detailedLogs: boolean = false;
  apiEndpoint: string = 'https://api.commerce-proxiia.com';
  
  appVersion: string = '1.0.0';
  lastUpdate: Date = new Date('2024-01-15');
  cacheSize: string = '45.2 MB';
  storageUsed: string = '128.7 MB';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadSettings();
  }

  loadSettings() {
    this.settingCategories = [
      {
        id: 'general',
        title: 'Général',
        icon: '⚙️',
        description: 'Paramètres généraux de l\'application',
        settings: [
          {
            id: 'notifications',
            name: 'Notifications Push',
            description: 'Recevoir des notifications sur votre appareil',
            type: 'toggle',
            value: true
          },
          {
            id: 'language',
            name: 'Langue',
            description: 'Langue de l\'interface utilisateur',
            type: 'select',
            value: 'Français',
            options: ['Français', 'English', 'Español', 'Deutsch']
          },
          {
            id: 'theme',
            name: 'Thème',
            description: 'Apparence visuelle de l\'application',
            type: 'select',
            value: 'Auto',
            options: ['Auto', 'Clair', 'Sombre']
          }
        ]
      },
      {
        id: 'business',
        title: 'Commerce',
        icon: '🏪',
        description: 'Paramètres spécifiques à votre activité',
        settings: [
          {
            id: 'currency',
            name: 'Devise',
            description: 'Devise principale pour les prix et transactions',
            type: 'select',
            value: 'EUR (€)',
            options: ['EUR (€)', 'USD ($)', 'GBP (£)', 'CHF (CHF)']
          },
          {
            id: 'timezone',
            name: 'Fuseau Horaire',
            description: 'Fuseau horaire pour les dates et heures',
            type: 'select',
            value: 'Europe/Paris',
            options: ['Europe/Paris', 'UTC', 'America/New_York', 'Asia/Tokyo']
          },
          {
            id: 'autoBackup',
            name: 'Sauvegarde Automatique',
            description: 'Sauvegarder automatiquement vos données',
            type: 'toggle',
            value: true
          }
        ]
      },
      {
        id: 'ai',
        title: 'Intelligence Artificielle',
        icon: '🤖',
        description: 'Configuration des fonctionnalités IA',
        settings: [
          {
            id: 'aiEnabled',
            name: 'IA Activée',
            description: 'Activer les fonctionnalités d\'intelligence artificielle',
            type: 'toggle',
            value: true
          },
          {
            id: 'predictionAccuracy',
            name: 'Précision des Prédictions',
            description: 'Niveau de précision pour les analyses prédictives',
            type: 'select',
            value: 'Élevée',
            options: ['Basse', 'Moyenne', 'Élevée', 'Maximale']
          },
          {
            id: 'aiLearning',
            name: 'Apprentissage IA',
            description: 'Permettre à l\'IA d\'apprendre de vos données',
            type: 'toggle',
            value: true
          }
        ]
      },
      {
        id: 'security',
        title: 'Sécurité',
        icon: '🔒',
        description: 'Paramètres de sécurité et confidentialité',
        settings: [
          {
            id: 'biometricAuth',
            name: 'Authentification Biométrique',
            description: 'Utiliser l\'empreinte digitale ou Face ID',
            type: 'toggle',
            value: true
          },
          {
            id: 'autoLock',
            name: 'Verrouillage Automatique',
            description: 'Verrouiller l\'app après inactivité',
            type: 'toggle',
            value: true
          },
          {
            id: 'dataEncryption',
            name: 'Chiffrement des Données',
            description: 'Chiffrer les données sensibles',
            type: 'toggle',
            value: true
          }
        ]
      }
    ];
  }

  onSettingChange(setting: Setting) {
    console.log('Paramètre modifié:', setting.id, 'Nouvelle valeur:', setting.value);
    
    // Sauvegarder le paramètre
    this.saveSetting(setting);
    
    // Appliquer le paramètre si nécessaire
    this.applySetting(setting);
  }

  saveSetting(setting: Setting) {
    // TODO: Implémenter la sauvegarde en base de données
    localStorage.setItem(`setting_${setting.id}`, JSON.stringify(setting.value));
  }

  applySetting(setting: Setting) {
    switch (setting.id) {
      case 'theme':
        this.applyTheme(setting.value);
        break;
      case 'language':
        this.applyLanguage(setting.value);
        break;
      case 'aiEnabled':
        this.toggleAI(setting.value);
        break;
      case 'notifications':
        this.toggleNotifications(setting.value);
        break;
    }
  }

  applyTheme(theme: string) {
    console.log('Application du thème:', theme);
    // TODO: Implémenter le changement de thème
  }

  applyLanguage(language: string) {
    console.log('Application de la langue:', language);
    // TODO: Implémenter le changement de langue
  }

  toggleAI(enabled: boolean) {
    console.log('IA activée:', enabled);
    // TODO: Implémenter l\'activation/désactivation de l\'IA
  }

  toggleNotifications(enabled: boolean) {
    console.log('Notifications activées:', enabled);
    // TODO: Implémenter l\'activation/désactivation des notifications
  }

  saveAllSettings() {
    console.log('Sauvegarde de tous les paramètres...');
    
    // Sauvegarder tous les paramètres
    this.settingCategories.forEach(category => {
      category.settings.forEach(setting => {
        this.saveSetting(setting);
      });
    });
    
    // TODO: Afficher une confirmation
    alert('Tous les paramètres ont été sauvegardés !');
  }

  resetToDefaults() {
    if (confirm('Êtes-vous sûr de vouloir restaurer tous les paramètres par défaut ?')) {
      console.log('Restauration des paramètres par défaut...');
      
      // TODO: Implémenter la restauration des valeurs par défaut
      this.loadSettings();
      
      alert('Paramètres restaurés par défaut !');
    }
  }

  exportSettings() {
    console.log('Export des paramètres...');
    
    const settingsData = {
      categories: this.settingCategories,
      advanced: {
        developerMode: this.developerMode,
        detailedLogs: this.detailedLogs,
        apiEndpoint: this.apiEndpoint
      },
      system: {
        appVersion: this.appVersion,
        lastUpdate: this.lastUpdate,
        cacheSize: this.cacheSize,
        storageUsed: this.storageUsed
      }
    };
    
    // Créer et télécharger le fichier JSON
    const dataStr = JSON.stringify(settingsData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'commerce-proxiia-settings.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  executeSettingAction(setting: Setting) {
    console.log('Exécution de l\'action:', setting.action);
    // TODO: Implémenter l\'exécution des actions
  }

  toggleDeveloperMode() {
    console.log('Mode développeur:', this.developerMode);
    // TODO: Implémenter le mode développeur
  }

  toggleDetailedLogs() {
    console.log('Logs détaillés:', this.detailedLogs);
    // TODO: Implémenter les logs détaillés
  }

  updateApiEndpoint() {
    console.log('Nouveau endpoint API:', this.apiEndpoint);
    // TODO: Implémenter la mise à jour de l'endpoint API
  }

  clearCache() {
    if (confirm('Voulez-vous vider le cache de l\'application ?')) {
      console.log('Vidage du cache...');
      // TODO: Implémenter le vidage du cache
      this.cacheSize = '0 MB';
      alert('Cache vidé avec succès !');
    }
  }

  checkForUpdates() {
    console.log('Vérification des mises à jour...');
    // TODO: Implémenter la vérification des mises à jour
    alert('Aucune mise à jour disponible pour le moment.');
  }

  resetApp() {
    if (confirm('ATTENTION : Cette action va réinitialiser complètement l\'application. Toutes vos données seront perdues. Êtes-vous absolument sûr ?')) {
      console.log('Réinitialisation de l\'application...');
      // TODO: Implémenter la réinitialisation complète
      alert('Application réinitialisée. Redémarrage en cours...');
    }
  }
}







