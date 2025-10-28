const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/library', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log('✅ Connected to MongoDB');
  
  const User = require('./models/User');
  const Book = require('./models/Book');
  
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = new User({
      name: 'Admin User',
      email: 'admin@test.com',
      password: hashedPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('✅ Admin created: admin@test.com / admin123');
    
    const book = new Book({
      title: 'Test Book',
      author: 'Test Author',
      category: 'Fiction',
      quantity: 5
    });
    await book.save();
    console.log('✅ Test book created');
    
  } catch (error) {
    console.log('Data already exists or error:', error.message);
  }
  
  mongoose.connection.close();
}).catch(err => {
  console.error('❌ MongoDB error:', err.message);
});