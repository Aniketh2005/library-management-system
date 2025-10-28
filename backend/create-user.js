const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/library').then(async () => {
  const User = require('./models/User');
  
  const hashedPassword = await bcrypt.hash('test123', 10);
  const user = new User({
    name: 'Test User',
    email: 'test@test.com',
    password: hashedPassword,
    role: 'admin'
  });
  
  try {
    await user.save();
    console.log('✅ User created: test@test.com / test123');
  } catch (error) {
    console.log('User exists or error:', error.message);
  }
  
  mongoose.connection.close();
});