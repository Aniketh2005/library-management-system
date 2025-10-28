import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';

@Component({
  selector: 'app-issued-books',
  template: `
    <div>
      <h2>Issued Books</h2>
      <table>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Issued To</th>
          <th>Issue Date</th>
          <th>Actions</th>
        </tr>
        <tr *ngFor="let issued of issuedBooks">
          <td>{{issued.book?.title}}</td>
          <td>{{issued.book?.author}}</td>
          <td>{{issued.user?.name}}</td>
          <td>{{issued.issueDate | date}}</td>
          <td>
            <button (click)="returnBook(issued._id)">Return</button>
          </td>
        </tr>
      </table>
    </div>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ddd; padding: 8px; }
  `]
})
export class IssuedBooksComponent implements OnInit {
  issuedBooks: any[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadIssuedBooks();
  }

  loadIssuedBooks() {
    this.bookService.getIssuedBooks().subscribe(data => this.issuedBooks = data as any);
  }

  returnBook(id: string) {
    this.bookService.returnBook(id).subscribe(() => this.loadIssuedBooks());
  }
}