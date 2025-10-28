import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div>
      <h2>Dashboard</h2>
      <div class="stats">
        <div>Total Books: {{stats.total}}</div>
        <div>Available: {{stats.available}}</div>
        <div>Issued: {{stats.issued}}</div>
      </div>
    </div>
  `,
  styles: [`
    .stats div { display: inline-block; margin: 10px; padding: 20px; background: #f8f9fa; }
  `]
})
export class DashboardComponent implements OnInit {
  stats = { total: 0, available: 0, issued: 0 };

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.bookService.getStats().subscribe(data => this.stats = data as any);
  }
}