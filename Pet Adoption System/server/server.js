const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

// Import routes
const petRouter = require('./Routes/PetRoute');
const UserRoute = require('./Routes/UserRoute');
const AdminRoute = require('./Routes/AdminRoute');
const AdoptFormRoute = require('./Routes/AdoptFormRoute');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from images directory
app.use('/images', express.static(path.join(__dirname, 'images')));

// Use routes
app.use(petRouter);
app.use('/form', AdoptFormRoute);
app.use('/admin', AdminRoute);
app.use('/user', UserRoute);

// MongoDB connection
const mongooseURL = process.env.mongooseURL || 'mongodb://localhost:27017/pawfinds';

mongoose.connect(mongooseURL)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error: ', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
