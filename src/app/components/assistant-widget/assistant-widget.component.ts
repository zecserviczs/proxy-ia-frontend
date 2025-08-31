import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-assistant-widget',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <button 
      mat-fab 
      color="accent" 
      class="assistant-fab"
      (click)="toggle.emit()"
      *ngIf="isVisible">
      <mat-icon>smart_toy</mat-icon>
    </button>
  `,
  styles: [`
    .assistant-fab {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
    }
  `]
})
export class AssistantWidgetComponent {
  @Input() isVisible: boolean = false;
  @Output() toggle = new EventEmitter<void>();
}







