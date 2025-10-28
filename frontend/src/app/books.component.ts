import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';

@Component({
  selector: 'app-books',
  template: `
    <div>
      <h2>Books</h2>
      <button (click)="showAddForm = !showAddForm">Add Book</button>
      
      <div *ngIf="showAddForm" class="add-form">
        <h3>Add New Book</h3>
        <input [(ngModel)]="newBook.title" name="title" placeholder="Title">
        <input [(ngModel)]="newBook.author" name="author" placeholder="Author">
        <input [(ngModel)]="newBook.category" name="category" placeholder="Category">
        <input [(ngModel)]="newBook.quantity" name="quantity" type="number" placeholder="Quantity">
        <button (click)="addBook()">Add</button>
      </div>

      <table>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Actions</th>
        </tr>
        <tr *ngFor="let book of books">
          <td>{{book.title}}</td>
          <td>{{book.author}}</td>
          <td>{{book.category}}</td>
          <td>{{book.quantity}}</td>
          <td>
            <button *ngIf="book.available" (click)="issueBook(book._id)">Issue</button>
            <button (click)="deleteBook(book._id)">Delete</button>
          </td>
        </tr>
      </table>
    </div>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #ddd; padding: 8px; }
    .add-form { margin: 20px 0; padding: 20px; background: #f8f9fa; }
    .add-form input { margin: 5px; padding: 5px; }
  `]
})
export class BooksComponent implements OnInit {
  books: any[] = [];
  showAddForm = false;
  newBook = { title: '', author: '', category: '', quantity: 1 };

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(data => this.books = data as any);
  }

  addBook() {
    this.bookService.addBook(this.newBook).subscribe(() => {
      this.loadBooks();
      this.newBook = { title: '', author: '', category: '', quantity: 1 };
      this.showAddForm = false;
    });
  }

  issueBook(id: string) {
    this.bookService.issueBook(id).subscribe(() => this.loadBooks());
  }

  deleteBook(id: string) {
    this.bookService.deleteBook(id).subscribe(() => this.loadBooks());
  }
}