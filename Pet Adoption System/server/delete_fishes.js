const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/pawfinds').then(async () => {
  const db = mongoose.connection;
  
  // Delete Milo and Sophie (which are the other fishes in the database)
  const result = await db.collection('pets').deleteMany({ name: { $in: ['Milo', 'Sophie'] } });

  console.log(`Deleted ${result.deletedCount} fish(es) from the database.`);
  process.exit(0);
}).catch(console.error);
