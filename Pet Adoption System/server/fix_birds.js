const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/pawfinds').then(async () => {
  const db = mongoose.connection;
  
  // Update Toby and Simba to be Birds
  await db.collection('pets').updateMany(
    { name: { $in: ['Toby', 'Simba'] } },
    { $set: { type: 'Bird' } }
  );

  console.log('Fixed types for Toby and Simba to be Birds!');
  process.exit(0);
}).catch(console.error);
