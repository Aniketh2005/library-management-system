const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.showLogin = (req, res) => {
  res.render('login', { user: req.session.user });
};

exports.showRegister = (req, res) => {
  res.render('register', { user: req.session.user });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.render('login', { error: 'Invalid credentials' });
    }
    req.session.user = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.redirect('/dashboard');
  } catch (error) {
    res.render('login', { error: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, role: role || 'user' });
    await user.save();
    res.render('login', { success: 'Registration successful' });
  } catch (error) {
    res.render('register', { error: error.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};