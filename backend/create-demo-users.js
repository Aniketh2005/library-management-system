const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/library').then(async () => {
  const User = require('./models/User');
  
  const users = [
    { name: 'Admin User', email: 'admin@test.com', password: 'admin123', role: 'admin' },
    { name: 'John Member', email: 'user@test.com', password: 'user123', role: 'user' }
  ];
  
  for (const userData of users) {
    try {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: userData.role
      });
      await user.save();
      console.log(`✅ ${userData.role}: ${userData.email} / ${userData.password}`);
    } catch (error) {
      console.log(`User ${userData.email} exists`);
    }
  }
  
  mongoose.connection.close();
});