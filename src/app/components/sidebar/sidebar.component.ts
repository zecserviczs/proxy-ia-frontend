import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MatSidenavModule, MatListModule, MatIconModule, RouterModule],
  template: `
    <mat-sidenav-container>
      <mat-sidenav [opened]="!isCollapsed" mode="side" class="sidebar">
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active">
            <mat-icon>dashboard</mat-icon>
            <span>Tableau de bord</span>
          </a>
          <a mat-list-item routerLink="/products" routerLinkActive="active">
            <mat-icon>inventory</mat-icon>
            <span>Produits</span>
          </a>
          <a mat-list-item routerLink="/inventory" routerLinkActive="active">
            <mat-icon>store</mat-icon>
            <span>Inventaire</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
    </mat-sidenav-container>
  `,
  styles: [`
    .sidebar {
      width: 250px;
    }
    .active {
      background-color: rgba(0,0,0,0.1);
    }
  `]
})
export class SidebarComponent {
  @Input() isCollapsed: boolean = false;
  @Input() menuItems: any[] = [];
  @Output() toggle = new EventEmitter<void>();
}







