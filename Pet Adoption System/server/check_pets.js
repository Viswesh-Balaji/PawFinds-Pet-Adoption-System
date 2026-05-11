const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/pawfinds').then(async () => {
  const db = mongoose.connection;
  const pets = await db.collection('pets').find({ name: { $in: ['Max', 'Luna'] } }).toArray();
  console.log(JSON.stringify(pets, null, 2));
  process.exit(0);
}).catch(console.error);
