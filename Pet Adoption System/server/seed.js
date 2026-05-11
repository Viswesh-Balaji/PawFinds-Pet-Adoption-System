const mongoose = require('mongoose');
const Pet = require('./Model/PetModel');
require('dotenv').config();

const samplePets = [
  {
    name: 'Buddy',
    age: '2 years',
    area: 'New York',
    justification: 'Friendly and playful dog looking for a loving home.',
    email: 'owner1@example.com',
    phone: '123-456-7890',
    type: 'Dog',
    filename: '1718906085691-433161642.jpeg',
    status: 'Approved'
  },
  {
    name: 'Whiskers',
    age: '1 year',
    area: 'California',
    justification: 'Cute kitten that loves to cuddle.',
    email: 'owner2@example.com',
    phone: '987-654-3210',
    type: 'Cat',
    filename: '1718906182775-8078205.jpeg',
    status: 'Approved'
  },
  {
    name: 'Max',
    age: '3 years',
    area: 'Texas',
    justification: 'Energetic puppy ready for adventures.',
    email: 'owner3@example.com',
    phone: '555-123-4567',
    type: 'Dog',
    filename: '1718906255938-952635839.jpeg',
    status: 'Approved'
  },
  {
    name: 'Luna',
    age: '4 years',
    area: 'Florida',
    justification: 'Gentle cat with a sweet personality.',
    email: 'owner4@example.com',
    phone: '444-567-8901',
    type: 'Cat',
    filename: '1718906386213-550689756.jpg',
    status: 'Approved'
  },
  {
    name: 'Charlie',
    age: '5 years',
    area: 'Illinois',
    justification: 'Loyal companion seeking a forever home.',
    email: 'owner5@example.com',
    phone: '333-789-0123',
    type: 'Dog',
    filename: '1718906473944-923464963.jpg',
    status: 'Approved'
  },
  {
    name: 'Molly',
    age: '2 years',
    area: 'Arizona',
    justification: 'Playful pup who loves long walks.',
    email: 'owner6@example.com',
    phone: '222-111-2222',
    type: 'Dog',
    filename: '1718906531802-606585739.jpg',
    status: 'Approved'
  },
  {
    name: 'Daisy',
    age: '3 years',
    area: 'Nevada',
    justification: 'Sweet and calm dog, great with families.',
    email: 'owner7@example.com',
    phone: '111-222-3333',
    type: 'Dog',
    filename: '1718906609733-573010075.jpg',
    status: 'Approved'
  },
  {
    name: 'Oscar',
    age: '2 years',
    area: 'Colorado',
    justification: 'Smart kitten that enjoys interactive toys.',
    email: 'owner8@example.com',
    phone: '444-333-2222',
    type: 'Cat',
    filename: '1718906666835-21470791.jpeg',
    status: 'Approved'
  },
  {
    name: 'Nala',
    age: '1 year',
    area: 'Washington',
    justification: 'Curious cat who loves window watching.',
    email: 'owner9@example.com',
    phone: '777-888-9999',
    type: 'Cat',
    filename: '1718906728622-949628877.jpeg',
    status: 'Approved'
  },
  {
    name: 'Rocky',
    age: '4 years',
    area: 'Oregon',
    justification: 'Confident dog with a friendly vibe.',
    email: 'owner10@example.com',
    phone: '101-202-3030',
    type: 'Dog',
    filename: '1718906809727-756049182.jpg',
    status: 'Approved'
  },
  {
    name: 'Milo',
    age: '6 years',
    area: 'Georgia',
    justification: 'Gentle dog who enjoys cozy evenings.',
    email: 'owner11@example.com',
    phone: '404-505-6060',
    type: 'Dog',
    filename: '1718906865077-840488064.jpg',
    status: 'Approved'
  },
  {
    name: 'Sophie',
    age: '2 years',
    area: 'Utah',
    justification: 'Active cat ready for a fun new home.',
    email: 'owner12@example.com',
    phone: '707-808-9090',
    type: 'Cat',
    filename: '1718906922560-440283942.jpg',
    status: 'Approved'
  },
  {
    name: 'Toby',
    age: '3 years',
    area: 'Michigan',
    justification: 'Cuddly companion who loves attention.',
    email: 'owner13@example.com',
    phone: '909-010-1111',
    type: 'Dog',
    filename: '1718906991558-261228787.jpg',
    status: 'Approved'
  },
  {
    name: 'Simba',
    age: '2 years',
    area: 'Louisiana',
    justification: 'Playful cat that enjoys chasing toys.',
    email: 'owner14@example.com',
    phone: '121-212-1212',
    type: 'Cat',
    filename: '1718907035908-804370403.jpg',
    status: 'Approved'
  },
  {
    name: 'Angel',
    age: '5 years',
    area: 'Massachusetts',
    justification: 'Faithful dog who bonds quickly.',
    email: 'owner15@example.com',
    phone: '131-313-1313',
    type: 'Dog',
    filename: '1718907085550-787999544.jpg',
    status: 'Approved'
  },
  {
    name: 'Bella',
    age: '2 years',
    area: 'New Jersey',
    justification: 'Gentle pup that loves meeting new people.',
    email: 'owner16@example.com',
    phone: '515-161-7171',
    type: 'Dog',
    filename: '1719079003718-487030209.jpg',
    status: 'Approved'
  },
  {
    name: 'Maggie',
    age: '3 years',
    area: 'Delaware',
    justification: 'Calm dog with a sweet temperament.',
    email: 'owner17@example.com',
    phone: '515-181-8181',
    type: 'Dog',
    filename: '1719079052044-631328966.jpg',
    status: 'Approved'
  },
  {
    name: 'Chloe',
    age: '1 year',
    area: 'Oklahoma',
    justification: 'Playful kitten ready for family fun.',
    email: 'owner18@example.com',
    phone: '515-202-1212',
    type: 'Cat',
    filename: '1769835841548-603477665.jpg',
    status: 'Approved'
  },
  {
    name: 'Harley',
    age: '4 years',
    area: 'Arizona',
    justification: 'Smart pet that learns quickly.',
    email: 'owner19@example.com',
    phone: '515-232-3434',
    type: 'Dog',
    filename: '1769845620996-958813279.jpg',
    status: 'Approved'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pawfinds', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing pets
    await Pet.deleteMany({});
    console.log('Cleared existing pets');

    // Insert sample pets
    await Pet.insertMany(samplePets);
    console.log('Sample pets inserted successfully');

    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
