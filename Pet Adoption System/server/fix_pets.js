const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/pawfinds').then(async () => {
  const db = mongoose.connection;
  
  // New York (Dog picture): name should be Max, type should be Dog
  await db.collection('pets').updateOne(
    { _id: new mongoose.Types.ObjectId('69fd7f08f8be937433021766') },
    { $set: { name: 'Max', type: 'Dog' } }
  );

  // Boston (Cat picture): name should be Luna, type should be Cat
  await db.collection('pets').updateOne(
    { _id: new mongoose.Types.ObjectId('69fd7f43f8be937433021768') },
    { $set: { name: 'Luna', type: 'Cat' } }
  );

  console.log('Fixed names and types for New York and Boston pets!');
  process.exit(0);
}).catch(console.error);
