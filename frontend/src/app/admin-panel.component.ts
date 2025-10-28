import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';

@Component({
  selector: 'app-admin-panel',
  template: `
    <div>
      <h2>Admin Panel</h2>
      <div class="stats">
        <div>Total Books: {{stats.totalBooks}}</div>
        <div>Total Users: {{stats.totalUsers}}</div>
      </div>
      
      <h3>Users</h3>
      <table>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
        <tr *ngFor="let user of users">
          <td>{{user.name}}</td>
          <td>{{user.email}}</td>
          <td>{{user.role}}</td>
          <td>
            <button (click)="deleteUser(user._id)">Delete</button>
          </td>
        </tr>
      </table>
    </div>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ddd; padding: 8px; }
    .stats div { display: inline-block; margin: 10px; padding: 20px; background: #f8f9fa; }
  `]
})
export class AdminPanelComponent implements OnInit {
  users: any[] = [];
  stats = { totalBooks: 0, totalUsers: 0 };

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadUsers();
    this.loadStats();
  }

  loadUsers() {
    this.bookService.getUsers().subscribe(data => this.users = data as any);
  }

  loadStats() {
    this.bookService.getAdminStats().subscribe(data => this.stats = data as any);
  }

  deleteUser(id: string) {
    this.bookService.deleteUser(id).subscribe(() => this.loadUsers());
  }
}