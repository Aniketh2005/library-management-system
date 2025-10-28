# Library Management System - MEAN Stack

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running on localhost:27017)
- Angular CLI: `npm install -g @angular/cli`

### Backend Setup
```bash
cd backend
npm install
npm start
```
Server runs on http://localhost:3000

### Frontend Setup
```bash
cd frontend
npm install
ng serve
```
App runs on http://localhost:4200

## Features
- Add new books (title, author, ISBN)
- View all books
- Delete books
- Real-time book count

## API Endpoints
- GET /api/books - Get all books
- POST /api/books - Add new book
- DELETE /api/books/:id - Delete book

## Database Schema
```javascript
{
  title: String (required),
  author: String (required),
  isbn: String (required, unique),
  available: Boolean (default: true),
  timestamps: true
}
```