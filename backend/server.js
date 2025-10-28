const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const methodOverride = require('method-override');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:4200', credentials: true }));

app.set('view engine', 'jade');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(session({
  secret: 'library-secret',
  resave: false,
  saveUninitialized: false
}));

mongoose.connect('mongodb://localhost:27017/library', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

const authMiddleware = (req, res, next) => {
  if (!req.session.user && req.path !== '/login' && req.path !== '/register') {
    return res.redirect('/login');
  }
  next();
};

const adminMiddleware = (req, res, next) => {
  if (req.session.user?.role !== 'admin') {
    return res.redirect('/dashboard');
  }
  next();
};

app.get('/', (req, res) => res.redirect('/login'));

const authController = require('./controllers/authController');
const bookController = require('./controllers/bookController');
const dashboardController = require('./controllers/dashboardController');
const issuedController = require('./controllers/issuedController');

app.get('/login', authController.showLogin);
app.post('/login', authController.login);
app.get('/register', authController.showRegister);
app.post('/register', authController.register);
app.get('/logout', authController.logout);

app.use(authMiddleware);

app.get('/dashboard', dashboardController.showDashboard);
app.get('/admin', adminMiddleware, dashboardController.showAdminPanel);
app.get('/books', bookController.showBooks);
app.get('/books/add', adminMiddleware, bookController.showAddBook);
app.post('/books/add', adminMiddleware, bookController.addBook);
app.get('/books/edit/:id', adminMiddleware, bookController.showEditBook);
app.post('/books/edit/:id', adminMiddleware, bookController.updateBook);
app.post('/books/delete/:id', adminMiddleware, bookController.deleteBook);
app.post('/books/issue', bookController.issueBook);
app.get('/issued', issuedController.showIssuedBooks);
app.post('/issued/return/:id', issuedController.returnBook);
app.post('/users/delete/:id', adminMiddleware, async (req, res) => {
  try {
    const User = require('./models/User');
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/admin');
  } catch (error) {
    res.redirect('/admin?error=' + error.message);
  }
});

// API Routes for Angular frontend
app.post('/api/login', async (req, res) => {
  try {
    const bcrypt = require('bcryptjs');
    const User = require('./models/User');
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    const user = await User.findOne({ email });
    console.log('User found:', !!user);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    console.log('Password match:', passwordMatch);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid password' });
    }
    req.session.user = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.json({ user: req.session.user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const bcrypt = require('bcryptjs');
    const User = require('./models/User');
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, role: role || 'user' });
    await user.save();
    res.json({ message: 'Registration successful' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
app.get('/api/books', async (req, res) => {
  try {
    const Book = require('./models/Book');
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/books', async (req, res) => {
  try {
    const Book = require('./models/Book');
    const book = new Book(req.body);
    await book.save();
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    const Book = require('./models/Book');
    await Book.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/issued', async (req, res) => {
  try {
    const IssuedBook = require('./models/IssuedBook');
    const issuedBooks = await IssuedBook.find({ status: 'issued' })
      .populate('book')
      .populate('user');
    res.json(issuedBooks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const Book = require('./models/Book');
    const total = await Book.countDocuments();
    const available = await Book.countDocuments({ available: true });
    const issued = await Book.countDocuments({ available: false });
    res.json({ total, available, issued });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));