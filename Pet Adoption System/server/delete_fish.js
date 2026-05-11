const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/pawfinds').then(async () => {
  const db = mongoose.connection;
  
  // Delete the fish named "Rocky" from the pets collection
  const result = await db.collection('pets').deleteOne({ name: 'Rocky' });

  console.log(`Deleted ${result.deletedCount} pet(s) named Rocky.`);
  process.exit(0);
}).catch(console.error);
