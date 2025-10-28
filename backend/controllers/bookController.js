const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');

exports.showBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.render('books', { user: req.session.user, books });
  } catch (error) {
    res.render('books', { user: req.session.user, books: [], error: error.message });
  }
};

exports.showAddBook = (req, res) => {
  res.render('add-book', { user: req.session.user });
};

exports.addBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.redirect('/books?success=Book added successfully');
  } catch (error) {
    res.render('add-book', { user: req.session.user, error: error.message });
  }
};

exports.showEditBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    res.render('edit-book', { user: req.session.user, book });
  } catch (error) {
    res.redirect('/books');
  }
};

exports.updateBook = async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/books');
  } catch (error) {
    res.redirect('/books');
  }
};

exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/books');
  } catch (error) {
    res.redirect('/books');
  }
};

exports.issueBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const book = await Book.findById(bookId);
    if (!book || !book.available) {
      return res.redirect('/books?error=Book not available');
    }
    await Book.findByIdAndUpdate(bookId, { available: false, issuedTo: req.session.user.id });
    const issuedBook = new IssuedBook({ book: bookId, user: req.session.user.id });
    await issuedBook.save();
    res.redirect('/books?success=Book issued successfully');
  } catch (error) {
    res.redirect('/books?error=' + error.message);
  }
};