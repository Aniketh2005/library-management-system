import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <nav *ngIf="authService.isLoggedIn()" style="background: rgba(255,255,255,0.9); padding: 15px; border-radius: 10px; margin-bottom: 20px; backdrop-filter: blur(10px); animation: slideDown 0.5s ease-out;">
        <h2 style="margin: 0 0 15px 0; color: #333; text-align: center;">📚 Library Management System</h2>
        <div style="text-align: center;">
          <a routerLink="/dashboard" class="btn btn-primary">📊 Dashboard</a>
          <a routerLink="/books" class="btn btn-primary">📖 Books</a>
          <a routerLink="/issued-books" class="btn btn-primary">📋 Issued Books</a>
          <a *ngIf="authService.isAdmin()" routerLink="/admin-panel" class="btn btn-primary">👨‍💼 Admin</a>
          <button (click)="logout()" class="btn btn-danger">🚪 Logout</button>
        </div>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}