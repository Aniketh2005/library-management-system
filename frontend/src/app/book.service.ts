import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getBooks() {
    return this.http.get(`${this.apiUrl}/api/books`);
  }

  addBook(book: any) {
    return this.http.post(`${this.apiUrl}/api/books`, book);
  }

  deleteBook(id: string) {
    return this.http.delete(`${this.apiUrl}/api/books/${id}`);
  }

  issueBook(bookId: string) {
    return this.http.post(`${this.apiUrl}/books/issue`, { bookId });
  }

  getIssuedBooks() {
    return this.http.get(`${this.apiUrl}/api/issued`);
  }

  returnBook(id: string) {
    return this.http.post(`${this.apiUrl}/issued/return/${id}`, {});
  }

  getStats() {
    return this.http.get(`${this.apiUrl}/api/stats`);
  }

  getUsers() {
    return this.http.get(`${this.apiUrl}/api/users`);
  }

  getAdminStats() {
    return this.http.get(`${this.apiUrl}/api/admin/stats`);
  }

  deleteUser(id: string) {
    return this.http.delete(`${this.apiUrl}/users/delete/${id}`);
  }
}