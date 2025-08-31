import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatBottomSheetModule, MatBottomSheet } from '@angular/material/bottom-sheet';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface AIStatus {
  deepLearning: any;
  conversationalAI: any;
  visualization3D: any;
  overallStatus: string;
  deepLearningModels?: any[];
  conversationResponse?: any;
}

interface AIModel {
  id: string;
  name: string;
  type: string;
  status: 'training' | 'ready' | 'error';
  accuracy: number;
  lastUpdated: string;
  description: string;
}

interface Prediction {
  id: string;
  type: string;
  input: any;
  output: any;
  confidence: number;
  timestamp: string;
}

@Component({
  selector: 'app-mobile-ai-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTabsModule,
    MatListModule,
    MatExpansionModule,
    MatSnackBarModule,
    MatBottomSheetModule,
    HttpClientModule
  ],
  template: `
    <div class="ai-dashboard-container">
      <!-- En-tête du dashboard IA -->
      <div class="ai-header">
        <div class="header-content">
          <div class="header-icon">🤖</div>
          <div class="header-info">
            <h1>Dashboard IA</h1>
            <p>Intelligence Artificielle pour votre commerce</p>
          </div>
          <div class="status-indicator">
            <mat-chip [color]="getStatusColor(aiStatus?.overallStatus || 'ALL_SYSTEMS_OPERATIONAL')" selected>
              {{ aiStatus?.overallStatus || 'ALL_SYSTEMS_OPERATIONAL' }}
            </mat-chip>
          </div>
        </div>
      </div>

      <!-- Onglets principaux -->
      <mat-tab-group class="ai-tabs" animationDuration="300ms">
        
        <!-- Onglet Deep Learning -->
        <mat-tab label="🧠 Deep Learning">
          <div class="tab-content">
            <div class="models-overview">
              <h3>Modèles IA</h3>
              <div class="models-grid">
                <mat-card *ngFor="let model of aiModels" class="model-card">
                  <mat-card-header>
                    <div class="model-icon">{{ getModelIcon(model.type) }}</div>
                    <div class="model-info">
                      <mat-card-title>{{ model.name }}</mat-card-title>
                      <mat-card-subtitle>{{ model.type }}</mat-card-subtitle>
                    </div>
                    <mat-chip [color]="getModelStatusColor(model.status)" selected>
                      {{ getModelStatusLabel(model.status) }}
                    </mat-chip>
                  </mat-card-header>
                  
                  <mat-card-content>
                    <div class="model-metrics">
                      <div class="metric">
                        <span class="metric-label">Précision:</span>
                        <span class="metric-value">{{ model.accuracy }}%</span>
                      </div>
                      <div class="metric">
                        <span class="metric-label">Dernière MAJ:</span>
                        <span class="metric-value">{{ model.lastUpdated | date:'short' }}</span>
                      </div>
                    </div>
                    
                    <p class="model-description">{{ model.description }}</p>
                    
                    <div class="model-actions">
                      <button mat-button color="primary" (click)="trainModel(model)">
                        <mat-icon>refresh</mat-icon>
                        Entraîner
                      </button>
                      <button mat-button color="accent" (click)="testModel(model)">
                        <mat-icon>play_arrow</mat-icon>
                        Tester
                      </button>
                      <button mat-button color="warn" (click)="deleteModel(model)">
                        <mat-icon>delete</mat-icon>
                        Supprimer
                      </button>
                    </div>
                  </mat-card-content>
                </mat-card>
              </div>
              
              <div class="add-model-section">
                <button mat-raised-button color="primary" (click)="addNewModel()">
                  <mat-icon>add</mat-icon>
                  Nouveau Modèle
                </button>
              </div>
            </div>
          </div>
        </mat-tab>

        <!-- Onglet IA Conversationnelle -->
        <mat-tab label="💬 Conversation">
          <div class="tab-content">
            <div class="conversation-section">
              <h3>Assistant IA Conversationnel</h3>
              
              <div class="conversation-input">
                <div class="input-wrapper">
                  <input [(ngModel)]="userQuestion" 
                         placeholder="Posez votre question à l'IA..."
                         class="question-input"
                         (keyup.enter)="askQuestion()">
                  <button mat-icon-button 
                          color="primary"
                          (click)="askQuestion()"
                          [disabled]="!userQuestion.trim()">
                    <mat-icon>send</mat-icon>
                  </button>
                </div>
              </div>

              <div class="conversation-history" *ngIf="conversationHistory.length > 0">
                <h4>Historique des Conversations</h4>
                <div class="conversation-list">
                  <div *ngFor="let message of conversationHistory" 
                       class="conversation-message"
                       [class.user-message]="message.type === 'user'"
                       [class.ai-message]="message.type === 'ai'">
                    
                    <div class="message-header">
                      <div class="message-avatar">
                        {{ message.type === 'user' ? '👤' : '🤖' }}
                      </div>
                      <div class="message-info">
                        <div class="message-author">
                          {{ message.type === 'user' ? 'Vous' : 'Assistant IA' }}
                        </div>
                        <div class="message-time">
                          {{ message.timestamp | date:'shortTime' }}
                        </div>
                      </div>
                    </div>
                    
                    <div class="message-content">
                      {{ message.content }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="quick-questions">
                <h4>Questions Rapides</h4>
                <div class="questions-grid">
                  <button *ngFor="let question of quickQuestions"
                          mat-button
                          color="accent"
                          class="quick-question-btn"
                          (click)="useQuickQuestion(question)">
                    {{ question }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </mat-tab>

        <!-- Onglet Visualisation 3D -->
        <mat-tab label="🎨 Visualisation 3D">
          <div class="tab-content">
            <div class="visualization-section">
              <h3>Visualisations 3D</h3>
              
              <div class="visualization-options">
                <div class="option-card">
                  <div class="option-icon">📊</div>
                  <div class="option-content">
                    <h4>Analyse des Ventes</h4>
                    <p>Visualisez vos données de vente en 3D</p>
                    <button mat-raised-button color="primary" (click)="generateSalesVisualization()">
                      Générer
                    </button>
                  </div>
                </div>
                
                <div class="option-card">
                  <div class="option-icon">📦</div>
                  <div class="option-content">
                    <h4>Inventaire</h4>
                    <p>Représentation 3D de votre stock</p>
                    <button mat-raised-button color="primary" (click)="generateInventoryVisualization()">
                      Générer
                    </button>
                  </div>
                </div>
                
                <div class="option-card">
                  <div class="option-icon">👥</div>
                  <div class="option-content">
                    <h4>Analyse Client</h4>
                    <p>Segmentation des clients en 3D</p>
                    <button mat-raised-button color="primary" (click)="generateCustomerVisualization()">
                      Générer
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="visualization-preview" *ngIf="currentVisualization">
                <h4>Aperçu de la Visualisation</h4>
                <div class="preview-container">
                  <div class="preview-placeholder">
                    🎨 Visualisation 3D en cours de génération...
                  </div>
                  <div class="preview-actions">
                    <button mat-button color="primary" (click)="downloadVisualization()">
                      <mat-icon>download</mat-icon>
                      Télécharger
                    </button>
                    <button mat-button color="accent" (click)="shareVisualization()">
                      <mat-icon>share</mat-icon>
                      Partager
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </mat-tab>

        <!-- Onglet Métriques -->
        <mat-tab label="📈 Métriques">
          <div class="tab-content">
            <div class="metrics-section">
              <h3>Métriques de Performance IA</h3>
              
              <div class="metrics-grid">
                <mat-card class="metric-card">
                  <mat-card-content>
                    <div class="metric-icon">🎯</div>
                    <div class="metric-value">{{ overallAccuracy }}%</div>
                    <div class="metric-label">Précision Globale</div>
                    <mat-progress-bar [value]="overallAccuracy" color="primary"></mat-progress-bar>
                  </mat-card-content>
                </mat-card>
                
                <mat-card class="metric-card">
                  <mat-card-content>
                    <div class="metric-icon">⚡</div>
                    <div class="metric-value">{{ averageResponseTime }}ms</div>
                    <div class="metric-label">Temps de Réponse</div>
                    <mat-progress-bar [value]="getResponseTimeScore()" color="accent"></mat-progress-bar>
                  </mat-card-content>
                </mat-card>
                
                <mat-card class="metric-card">
                  <mat-card-content>
                    <div class="metric-icon">🔄</div>
                    <div class="metric-value">{{ modelsInTraining }}</div>
                    <div class="metric-label">Modèles en Entraînement</div>
                    <mat-progress-bar [value]="getTrainingProgress()" color="warn"></mat-progress-bar>
                  </mat-card-content>
                </mat-card>
                
                <mat-card class="metric-card">
                  <mat-card-content>
                    <div class="metric-icon">💾</div>
                    <div class="metric-value">{{ dataProcessed }}GB</div>
                    <div class="metric-label">Données Traitées</div>
                    <mat-progress-bar [value]="getDataProcessedScore()" color="primary"></mat-progress-bar>
                  </mat-card-content>
                </mat-card>
              </div>
              
              <div class="performance-chart">
                <h4>Évolution des Performances</h4>
                <div class="chart-placeholder">
                  📊 Graphique de performance en cours de chargement...
                </div>
              </div>
            </div>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .ai-dashboard-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .ai-header {
      margin-bottom: 32px;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      color: white;
    }

    .header-icon {
      font-size: 3rem;
    }

    .header-info h1 {
      margin: 0 0 8px 0;
      font-size: 2rem;
      font-weight: 700;
    }

    .header-info p {
      margin: 0;
      opacity: 0.9;
      font-size: 1.1rem;
    }

    .status-indicator {
      margin-left: auto;
    }

    .ai-tabs {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .tab-content {
      padding: 24px;
    }

    .tab-content h3 {
      margin: 0 0 24px 0;
      color: #333;
      font-size: 1.5rem;
      font-weight: 600;
    }

    /* Styles pour les modèles IA */
    .models-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }

    .model-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .model-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .model-card mat-card-header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }

    .model-icon {
      font-size: 2.5rem;
      min-width: 60px;
      text-align: center;
    }

    .model-info {
      flex: 1;
    }

    .model-metrics {
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
    }

    .metric {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .metric-label {
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 4px;
    }

    .metric-value {
      font-weight: 600;
      color: #333;
    }

    .model-description {
      color: #666;
      line-height: 1.5;
      margin-bottom: 20px;
    }

    .model-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
    }

    .add-model-section {
      text-align: center;
      padding: 20px;
      border-top: 1px solid #e0e0e0;
    }

    /* Styles pour la conversation */
    .conversation-input {
      margin-bottom: 24px;
    }

    .input-wrapper {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .question-input {
      flex: 1;
      padding: 16px;
      border: 2px solid #e0e0e0;
      border-radius: 25px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .question-input:focus {
      outline: none;
      border-color: #667eea;
    }

    .conversation-history {
      margin-bottom: 24px;
    }

    .conversation-history h4 {
      margin: 0 0 16px 0;
      color: #333;
    }

    .conversation-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .conversation-message {
      padding: 16px;
      border-radius: 12px;
      background: #f8f9fa;
    }

    .conversation-message.user-message {
      background: #e3f2fd;
      margin-left: 20%;
    }

    .conversation-message.ai-message {
      background: #f3e5f5;
      margin-right: 20%;
    }

    .message-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    .message-avatar {
      font-size: 1.5rem;
    }

    .message-author {
      font-weight: 600;
      color: #333;
    }

    .message-time {
      font-size: 0.8rem;
      color: #666;
      margin-left: auto;
    }

    .message-content {
      color: #333;
      line-height: 1.4;
    }

    .quick-questions h4 {
      margin: 0 0 16px 0;
      color: #333;
    }

    .questions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
    }

    .quick-question-btn {
      padding: 12px 16px;
      border-radius: 8px;
      text-align: left;
      justify-content: flex-start;
    }

    /* Styles pour la visualisation */
    .visualization-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }

    .option-card {
      display: flex;
      gap: 16px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 12px;
      transition: transform 0.3s ease;
    }

    .option-card:hover {
      transform: translateY(-2px);
    }

    .option-icon {
      font-size: 3rem;
      min-width: 60px;
      text-align: center;
    }

    .option-content h4 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .option-content p {
      margin: 0 0 16px 0;
      color: #666;
      line-height: 1.4;
    }

    .visualization-preview {
      margin-top: 24px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 12px;
    }

    .preview-container {
      text-align: center;
    }

    .preview-placeholder {
      font-size: 1.2rem;
      color: #666;
      margin: 20px 0;
      padding: 40px;
      background: white;
      border-radius: 8px;
    }

    .preview-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
    }

    /* Styles pour les métriques */
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .metric-card {
      text-align: center;
      transition: transform 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-2px);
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
      margin-bottom: 16px;
    }

    .performance-chart {
      margin-top: 32px;
    }

    .performance-chart h4 {
      margin: 0 0 20px 0;
      color: #333;
    }

    .chart-placeholder {
      padding: 40px;
      background: #f8f9fa;
      border-radius: 8px;
      text-align: center;
      color: #666;
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .ai-dashboard-container {
        padding: 16px;
      }

      .header-content {
        flex-direction: column;
        text-align: center;
        gap: 16px;
      }

      .status-indicator {
        margin-left: 0;
      }

      .models-grid {
        grid-template-columns: 1fr;
      }

      .model-actions {
        flex-direction: column;
        align-items: stretch;
      }

      .conversation-message.user-message,
      .conversation-message.ai-message {
        margin-left: 0;
        margin-right: 0;
      }

      .visualization-options {
        grid-template-columns: 1fr;
      }

      .option-card {
        flex-direction: column;
        text-align: center;
      }

      .metrics-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }

      .preview-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `]
})
export class MobileAiDashboardComponent implements OnInit {
  aiStatus: AIStatus | null = null;
  aiModels: AIModel[] = [];
  conversationHistory: any[] = [];
  userQuestion: string = '';
  currentVisualization: any = null;
  
  // Métriques
  overallAccuracy: number = 87.5;
  averageResponseTime: number = 245;
  modelsInTraining: number = 2;
  dataProcessed: number = 15.7;

  quickQuestions = [
    'Comment optimiser mes prix ?',
    'Quels produits sont en rupture ?',
    'Analyse mes ventes du mois',
    'Recommandations pour l\'inventaire'
  ];

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private bottomSheet: MatBottomSheet
  ) {}

  ngOnInit() {
    this.loadAIStatus();
    this.loadAIModels();
    this.loadConversationHistory();
  }

  loadAIStatus() {
    // Simulation du chargement du statut IA
    this.aiStatus = {
      deepLearning: { status: 'operational', models: 5 },
      conversationalAI: { status: 'operational', active: true },
      visualization3D: { status: 'operational', available: true },
      overallStatus: 'ALL_SYSTEMS_OPERATIONAL'
    };
  }

  loadAIModels() {
    // Simulation des modèles IA
    this.aiModels = [
      {
        id: '1',
        name: 'Modèle de Prédiction des Ventes',
        type: 'LSTM',
        status: 'ready',
        accuracy: 92.3,
        lastUpdated: '2024-01-15T10:00:00',
        description: 'Modèle LSTM pour prédire les ventes futures basé sur l\'historique'
      },
      {
        id: '2',
        name: 'Classification des Produits',
        type: 'CNN',
        status: 'training',
        accuracy: 78.9,
        lastUpdated: '2024-01-15T09:30:00',
        description: 'Réseau de neurones convolutifs pour classifier automatiquement les produits'
      },
      {
        id: '3',
        name: 'Analyse des Sentiments',
        type: 'Transformer',
        status: 'ready',
        accuracy: 89.7,
        lastUpdated: '2024-01-14T16:00:00',
        description: 'Modèle Transformer pour analyser les sentiments des avis clients'
      }
    ];
  }

  loadConversationHistory() {
    // Simulation de l'historique des conversations
    this.conversationHistory = [
      {
        type: 'ai',
        content: 'Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider aujourd\'hui ?',
        timestamp: new Date('2024-01-15T10:00:00')
      }
    ];
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'ALL_SYSTEMS_OPERATIONAL': return 'primary';
      case 'DEGRADED_PERFORMANCE': return 'accent';
      case 'SYSTEM_ERROR': return 'warn';
      default: return 'default';
    }
  }

  getModelIcon(type: string): string {
    switch (type) {
      case 'LSTM': return '🔄';
      case 'CNN': return '🖼️';
      case 'Transformer': return '⚡';
      case 'GAN': return '🎨';
      default: return '🤖';
    }
  }

  getModelStatusColor(status: string): string {
    switch (status) {
      case 'ready': return 'primary';
      case 'training': return 'accent';
      case 'error': return 'warn';
      default: return 'default';
    }
  }

  getModelStatusLabel(status: string): string {
    switch (status) {
      case 'ready': return 'Prêt';
      case 'training': return 'Entraînement';
      case 'error': return 'Erreur';
      default: return status;
    }
  }

  trainModel(model: AIModel) {
    console.log('Entraînement du modèle:', model.name);
    this.snackBar.open(`Entraînement du modèle ${model.name} démarré`, 'Fermer', {
      duration: 3000
    });
  }

  testModel(model: AIModel) {
    console.log('Test du modèle:', model.name);
    this.snackBar.open(`Test du modèle ${model.name} en cours`, 'Fermer', {
      duration: 3000
    });
  }

  deleteModel(model: AIModel) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le modèle ${model.name} ?`)) {
      console.log('Suppression du modèle:', model.name);
      this.aiModels = this.aiModels.filter(m => m.id !== model.id);
      this.snackBar.open(`Modèle ${model.name} supprimé`, 'Fermer', {
        duration: 3000
      });
    }
  }

  addNewModel() {
    console.log('Ajout d\'un nouveau modèle');
    this.snackBar.open('Fonctionnalité d\'ajout de modèle en cours de développement', 'Fermer', {
      duration: 3000
    });
  }

  askQuestion() {
    if (!this.userQuestion.trim()) return;

    const userMessage = {
      type: 'user',
      content: this.userQuestion,
      timestamp: new Date()
    };

    this.conversationHistory.push(userMessage);

    // Simulation de la réponse de l'IA
    setTimeout(() => {
      const aiResponse = {
        type: 'ai',
        content: `Je comprends votre question : "${this.userQuestion}". Laissez-moi analyser vos données pour vous donner la meilleure réponse possible.`,
        timestamp: new Date()
      };
      this.conversationHistory.push(aiResponse);
    }, 1000);

    this.userQuestion = '';
  }

  useQuickQuestion(question: string) {
    this.userQuestion = question;
    this.askQuestion();
  }

  generateSalesVisualization() {
    console.log('Génération de la visualisation des ventes');
    this.currentVisualization = { type: 'sales', data: {} };
    this.snackBar.open('Génération de la visualisation des ventes en cours...', 'Fermer', {
      duration: 3000
    });
  }

  generateInventoryVisualization() {
    console.log('Génération de la visualisation de l\'inventaire');
    this.currentVisualization = { type: 'inventory', data: {} };
    this.snackBar.open('Génération de la visualisation de l\'inventaire en cours...', 'Fermer', {
      duration: 3000
    });
  }

  generateCustomerVisualization() {
    console.log('Génération de la visualisation des clients');
    this.currentVisualization = { type: 'customers', data: {} };
    this.snackBar.open('Génération de la visualisation des clients en cours...', 'Fermer', {
      duration: 3000
    });
  }

  downloadVisualization() {
    console.log('Téléchargement de la visualisation');
    this.snackBar.open('Téléchargement de la visualisation en cours...', 'Fermer', {
      duration: 3000
    });
  }

  shareVisualization() {
    console.log('Partage de la visualisation');
    this.snackBar.open('Partage de la visualisation en cours...', 'Fermer', {
      duration: 3000
    });
  }

  getResponseTimeScore(): number {
    if (this.averageResponseTime < 100) return 100;
    if (this.averageResponseTime < 500) return 80;
    if (this.averageResponseTime < 1000) return 60;
    return 40;
  }

  getTrainingProgress(): number {
    return (this.modelsInTraining / this.aiModels.length) * 100;
  }

  getDataProcessedScore(): number {
    return Math.min((this.dataProcessed / 20) * 100, 100);
  }
}
