const Book = require('../models/Book');
const User = require('../models/User');

exports.showDashboard = async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const availableBooks = await Book.countDocuments({ available: true });
    const issuedBooks = await Book.countDocuments({ available: false });
    res.render('dashboard', { 
      user: req.session.user, 
      totalBooks, 
      availableBooks, 
      issuedBooks 
    });
  } catch (error) {
    res.render('dashboard', { user: req.session.user, error: error.message });
  }
};

exports.showAdminPanel = async (req, res) => {
  try {
    const users = await User.find();
    const totalBooks = await Book.countDocuments();
    const totalUsers = await User.countDocuments();
    res.render('admin', { 
      user: req.session.user, 
      users, 
      totalBooks, 
      totalUsers 
    });
  } catch (error) {
    res.render('admin', { user: req.session.user, error: error.message });
  }
};