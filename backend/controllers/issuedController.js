const Book = require('../models/Book');
const IssuedBook = require('../models/IssuedBook');

exports.showIssuedBooks = async (req, res) => {
  try {
    const issuedBooks = await IssuedBook.find({ status: 'issued' })
      .populate('book')
      .populate('user');
    res.render('issued', { user: req.session.user, issuedBooks });
  } catch (error) {
    res.render('issued', { user: req.session.user, issuedBooks: [], error: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const issuedBook = await IssuedBook.findById(req.params.id);
    if (issuedBook) {
      await Book.findByIdAndUpdate(issuedBook.book, { available: true, $unset: { issuedTo: 1 } });
      await IssuedBook.findByIdAndUpdate(req.params.id, { status: 'returned', returnDate: new Date() });
    }
    res.redirect('/issued');
  } catch (error) {
    res.redirect('/issued');
  }
};