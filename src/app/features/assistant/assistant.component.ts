import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface ChatMessage {
  id: number;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  actions?: AssistantAction[];
}

interface AssistantAction {
  type: 'navigate' | 'create' | 'analyze' | 'report';
  label: string;
  icon: string;
  route?: string;
  action?: string;
}

interface QuickAction {
  title: string;
  description: string;
  icon: string;
  action: string;
  color: string;
}

@Component({
  selector: 'app-assistant',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatInputModule,
    MatListModule,
    HttpClientModule,
    RouterModule
  ],
  template: `
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">🤖 Assistant IA</h1>
        <p class="page-subtitle">Votre assistant intelligent pour le commerce</p>
      </div>
      
      <!-- Actions rapides -->
      <div class="quick-actions-grid">
        <mat-card *ngFor="let action of quickActions" 
                  class="quick-action-card"
                  [style.border-left-color]="action.color"
                  (click)="executeQuickAction(action)">
          <mat-card-content>
            <div class="action-icon">{{ action.icon }}</div>
            <div class="action-content">
              <div class="action-title">{{ action.title }}</div>
              <div class="action-description">{{ action.description }}</div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
      
      <!-- Chat de l'assistant -->
      <mat-card class="chat-card">
        <mat-card-header>
          <mat-card-title>💬 Conversation IA</mat-card-title>
          <mat-card-subtitle>Posez vos questions à l'assistant</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="chat-container">
            <div class="chat-messages" #chatContainer>
              <div *ngFor="let message of chatMessages" 
                   class="message"
                   [class.user-message]="message.type === 'user'"
                   [class.assistant-message]="message.type === 'assistant'">
                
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
                
                <!-- Suggestions de l'assistant -->
                <div *ngIf="message.suggestions && message.suggestions.length" 
                     class="message-suggestions">
                  <div class="suggestions-label">Suggestions:</div>
                  <div class="suggestions-list">
                    <mat-chip *ngFor="let suggestion of message.suggestions"
                             class="suggestion-chip"
                             (click)="useSuggestion(suggestion)">
                      {{ suggestion }}
                    </mat-chip>
                  </div>
                </div>
                
                <!-- Actions de l'assistant -->
                <div *ngIf="message.actions && message.actions.length" 
                     class="message-actions">
                  <div class="actions-label">Actions rapides:</div>
                  <div class="actions-list">
                    <button *ngFor="let action of message.actions"
                            mat-button
                            [color]="getActionColor(action.type)"
                            class="action-button"
                            (click)="executeAction(action)">
                      <mat-icon>{{ action.icon }}</mat-icon>
                      {{ action.label }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Zone de saisie -->
            <div class="chat-input-container">
              <div class="input-wrapper">
                <input matInput
                       [(ngModel)]="userInput"
                       placeholder="Posez votre question à l'assistant..."
                       class="chat-input"
                       (keyup.enter)="sendMessage()">
                <button mat-icon-button 
                        color="primary"
                        class="send-button"
                        (click)="sendMessage()"
                        [disabled]="!userInput.trim()">
                  <mat-icon>send</mat-icon>
                </button>
              </div>
              
              <!-- Exemples de questions -->
              <div class="example-questions">
                <div class="examples-label">Exemples de questions:</div>
                <div class="examples-list">
                  <mat-chip *ngFor="let example of exampleQuestions"
                           class="example-chip"
                           (click)="useExample(example)">
                    {{ example }}
                  </mat-chip>
                </div>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
      
      <!-- Statistiques de l'assistant -->
      <mat-card class="stats-card">
        <mat-card-header>
          <mat-card-title>📊 Statistiques de l'Assistant</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-icon">💬</div>
              <div class="stat-value">{{ totalMessages }}</div>
              <div class="stat-label">Messages</div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">🎯</div>
              <div class="stat-value">{{ accuracyRate }}%</div>
              <div class="stat-label">Précision</div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">⚡</div>
              <div class="stat-value">{{ averageResponseTime }}s</div>
              <div class="stat-label">Temps de réponse</div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">🚀</div>
              <div class="stat-value">{{ actionsExecuted }}</div>
              <div class="stat-label">Actions exécutées</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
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
    
    .quick-actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }
    
    .quick-action-card {
      cursor: pointer;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      border-left: 4px solid;
    }
    
    .quick-action-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    .quick-action-card mat-card-content {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px;
    }
    
    .action-icon {
      font-size: 2.5rem;
      min-width: 60px;
      text-align: center;
    }
    
    .action-content {
      flex: 1;
    }
    
    .action-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }
    
    .action-description {
      color: #666;
      font-size: 0.9rem;
      line-height: 1.4;
    }
    
    .chat-card {
      margin-bottom: 32px;
    }
    
    .chat-container {
      height: 500px;
      display: flex;
      flex-direction: column;
    }
    
    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    
    .message {
      margin-bottom: 20px;
      animation: fadeIn 0.3s ease;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .user-message {
      text-align: right;
    }
    
    .assistant-message {
      text-align: left;
    }
    
    .message-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    
    .user-message .message-header {
      flex-direction: row-reverse;
    }
    
    .message-avatar {
      font-size: 1.5rem;
      min-width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .message-info {
      display: flex;
      flex-direction: column;
    }
    
    .message-author {
      font-weight: 600;
      color: #333;
      font-size: 0.9rem;
    }
    
    .message-time {
      font-size: 0.8rem;
      color: #666;
    }
    
    .message-content {
      background: white;
      padding: 16px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      max-width: 80%;
      word-wrap: break-word;
    }
    
    .user-message .message-content {
      background: #1976d2;
      color: white;
      margin-left: auto;
    }
    
    .assistant-message .message-content {
      background: white;
      color: #333;
    }
    
    .message-suggestions,
    .message-actions {
      margin-top: 12px;
      padding: 12px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .suggestions-label,
    .actions-label {
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
      font-size: 0.9rem;
    }
    
    .suggestions-list,
    .actions-list {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .suggestion-chip {
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
    
    .suggestion-chip:hover {
      background-color: #e3f2fd;
    }
    
    .action-button {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
    }
    
    .chat-input-container {
      margin-top: auto;
    }
    
    .input-wrapper {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
    }
    
    .chat-input {
      flex: 1;
      padding: 16px;
      border: 2px solid #e0e0e0;
      border-radius: 25px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }
    
    .chat-input:focus {
      outline: none;
      border-color: #1976d2;
    }
    
    .send-button {
      width: 50px;
      height: 50px;
      border-radius: 50%;
    }
    
    .example-questions {
      margin-top: 16px;
    }
    
    .examples-label {
      font-weight: 600;
      color: #333;
      margin-bottom: 12px;
      font-size: 0.9rem;
    }
    
    .examples-list {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    
    .example-chip {
      cursor: pointer;
      transition: background-color 0.3s ease;
      font-size: 0.8rem;
    }
    
    .example-chip:hover {
      background-color: #e3f2fd;
    }
    
    .stats-card {
      margin-bottom: 24px;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
    }
    
    .stat-item {
      text-align: center;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      transition: transform 0.3s ease;
    }
    
    .stat-item:hover {
      transform: translateY(-2px);
    }
    
    .stat-icon {
      font-size: 2.5rem;
      margin-bottom: 12px;
    }
    
    .stat-value {
      font-size: 1.8rem;
      font-weight: 700;
      color: #1976d2;
      margin-bottom: 8px;
    }
    
    .stat-label {
      color: #666;
      font-size: 0.9rem;
    }
    
    @media (max-width: 768px) {
      :host {
        padding: 16px;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .quick-actions-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      
      .chat-container {
        height: 400px;
      }
      
      .message-content {
        max-width: 90%;
      }
      
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      
      .suggestions-list,
      .actions-list {
        justify-content: center;
      }
      
      .examples-list {
        justify-content: center;
      }
    }
  `]
})
export class AssistantComponent implements OnInit {
  userInput: string = '';
  chatMessages: ChatMessage[] = [];
  totalMessages: number = 0;
  accuracyRate: number = 95;
  averageResponseTime: number = 2.3;
  satisfactionRate: number = 92;
  actionsExecuted: number = 0;

  quickActions: QuickAction[] = [
    {
      title: 'Analyse des Ventes',
      description: 'Obtenez des insights sur vos performances commerciales',
      icon: '📊',
      action: 'analyze_sales',
      color: '#1976d2'
    },
    {
      title: 'Gestion des Stocks',
      description: 'Optimisez votre inventaire et évitez les ruptures',
      icon: '📦',
      action: 'manage_inventory',
      color: '#2e7d32'
    },
    {
      title: 'Prix Dynamiques',
      description: 'Ajustez automatiquement vos tarifs selon le marché',
      icon: '💰',
      action: 'dynamic_pricing',
      color: '#f57c00'
    },
    {
      title: 'Rapports IA',
      description: 'Générez des rapports intelligents et personnalisés',
      icon: '🤖',
      action: 'ai_reports',
      color: '#7b1fa2'
    }
  ];

  exampleQuestions: string[] = [
    'Comment optimiser mes prix ?',
    'Quels produits sont en rupture ?',
    'Analyse mes ventes du mois',
    'Recommandations pour l\'inventaire'
  ];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadAssistantData();
    this.initializeChat();
  }

  loadAssistantData() {
    // Récupérer les données de l'assistant depuis le backend
    this.http.get<any>('/api/assistant').subscribe({
      next: (data) => {
        // Charger les actions rapides depuis le backend
        if (data.quickActions) {
          this.quickActions = data.quickActions.map((action: any) => ({
            ...action,
            color: action.color || '#667eea'
          }));
        }
        
        // Charger l'historique des conversations
        if (data.chatHistory) {
          this.chatMessages = data.chatHistory.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
            suggestions: msg.suggestions || [],
            actions: msg.actions || []
          }));
        }
        
        // Mettre à jour les statistiques
        if (data.stats) {
          this.totalMessages = data.stats.totalMessages || 0;
          this.averageResponseTime = data.stats.averageResponseTime || 0;
          this.satisfactionRate = data.stats.satisfactionRate || 0;
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des données de l\'assistant:', error);
        // En cas d'erreur, utiliser les données par défaut
        this.loadFallbackAssistantData();
      }
    });
  }

  loadFallbackAssistantData() {
    // Données de fallback en cas d'erreur de connexion au backend
    this.quickActions = [
      {
        title: 'Analyse des Ventes',
        description: 'Obtenez des insights sur vos performances',
        icon: '📊',
        action: 'analyze_sales',
        color: '#667eea'
      },
      {
        title: 'Optimisation des Prix',
        description: 'Optimisez vos prix selon la concurrence',
        icon: '💰',
        action: 'optimize_pricing',
        color: '#38a169'
      }
    ];
  }

  initializeChat() {
    // Message de bienvenue
    this.addMessage('assistant', 
      'Bonjour ! Je suis votre assistant IA pour le commerce. Je peux vous aider à analyser vos données, optimiser vos prix, gérer votre inventaire et bien plus encore. Que souhaitez-vous faire aujourd\'hui ?',
      [
        'Comment optimiser mes prix ?',
        'Quels produits sont en rupture ?',
        'Analyse mes ventes du mois'
      ],
      [
        {
          type: 'navigate',
          label: 'Voir l\'inventaire',
          icon: 'inventory',
          route: '/inventory'
        },
        {
          type: 'analyze',
          label: 'Analyser les ventes',
          icon: 'analytics',
          action: 'analyze_sales'
        }
      ]
    );
  }

  addMessage(type: 'user' | 'assistant', content: string, suggestions?: string[], actions?: AssistantAction[]) {
    const message: ChatMessage = {
      id: Date.now(),
      type,
      content,
      timestamp: new Date(),
      suggestions,
      actions
    };
    
    this.chatMessages.push(message);
    this.totalMessages++;
    
    // Scroll vers le bas
    setTimeout(() => {
      this.scrollToBottom();
    }, 100);
  }

  sendMessage() {
    if (!this.userInput.trim()) return;
    
    const userMessage = this.userInput.trim();
    this.addMessage('user', userMessage);
    this.userInput = '';
    
    // Simuler la réponse de l'assistant
    this.simulateAssistantResponse(userMessage);
  }

  simulateAssistantResponse(userMessage: string) {
    setTimeout(() => {
      let response = '';
      let suggestions: string[] = [];
      let actions: AssistantAction[] = [];
      
      const lowerMessage = userMessage.toLowerCase();
      
      if (lowerMessage.includes('prix') || lowerMessage.includes('optimiser')) {
        response = 'Pour optimiser vos prix, je recommande d\'analyser la concurrence et d\'ajuster selon la demande. Voulez-vous que je lance une analyse concurrentielle ?';
        suggestions = ['Lancer l\'analyse', 'Voir les règles de prix', 'Historique des prix'];
        actions = [
          {
            type: 'analyze',
            label: 'Analyse concurrentielle',
            icon: 'trending_up',
            action: 'competitor_analysis'
          }
        ];
      } else if (lowerMessage.includes('rupture') || lowerMessage.includes('stock')) {
        response = 'Je détecte 3 produits en rupture de stock. Voulez-vous que je génère automatiquement des commandes fournisseurs ?';
        suggestions = ['Générer commandes', 'Voir l\'inventaire', 'Analyser la demande'];
        actions = [
          {
            type: 'navigate',
            label: 'Voir l\'inventaire',
            icon: 'inventory',
            route: '/inventory'
          }
        ];
      } else if (lowerMessage.includes('vente') || lowerMessage.includes('analyse')) {
        response = 'Vos ventes ont augmenté de 15% ce mois. Le produit le plus vendu est le Laptop Gaming Pro. Voulez-vous un rapport détaillé ?';
        suggestions = ['Rapport détaillé', 'Comparaison mensuelle', 'Prévisions'];
        actions = [
          {
            type: 'report',
            label: 'Générer rapport',
            icon: 'assessment',
            action: 'sales_report'
          }
        ];
      } else {
        response = 'Je comprends votre demande. Laissez-moi analyser vos données pour vous donner la meilleure réponse possible.';
        suggestions = ['Analyser les données', 'Voir le dashboard', 'Poser une autre question'];
      }
      
      this.addMessage('assistant', response, suggestions, actions);
    }, 1000);
  }

  useSuggestion(suggestion: string) {
    this.userInput = suggestion;
    this.sendMessage();
  }

  useExample(example: string) {
    this.userInput = example;
    this.sendMessage();
  }

  executeQuickAction(action: QuickAction) {
    console.log('Action rapide:', action.action);
    
    // Simuler l'exécution de l'action
    this.addMessage('assistant', 
      `J'exécute l'action "${action.title}". Laissez-moi analyser vos données...`,
      ['Voir les résultats', 'Continuer l\'analyse', 'Autre action']
    );
    
    this.actionsExecuted++;
  }

  executeAction(action: AssistantAction) {
    console.log('Exécution de l\'action:', action);
    
    if (action.type === 'navigate' && action.route) {
      // Navigation vers une route
      console.log('Navigation vers:', action.route);
    } else if (action.action) {
      // Exécution d'une action
      console.log('Exécution de l\'action:', action.action);
    }
    
    this.actionsExecuted++;
    
    // Confirmer l'action
    this.addMessage('assistant', 
      `Action "${action.label}" exécutée avec succès ! Que souhaitez-vous faire maintenant ?`,
      ['Continuer', 'Voir les résultats', 'Autre action']
    );
  }

  getActionColor(type: string): string {
    switch (type) {
      case 'navigate': return 'primary';
      case 'create': return 'accent';
      case 'analyze': return 'primary';
      case 'report': return 'accent';
      default: return 'primary';
    }
  }

  scrollToBottom() {
    const chatContainer = document.querySelector('.chat-messages');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }
}



