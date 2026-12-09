const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');


const reservationsRoutes = require('./routes/reservations');
const adminRoutes = require('./routes/admin');


const app = express();

app.use(
  cors({
    origin: [
      'http://localhost:3000',
      'https://hanzi-eta.vercel.app',
      'https://hanzi-git-main-roaa-rhayels-projects.vercel.app',
      'https://hanzi-b4v46ktay-roaa-rhayels-projects.vercel.app'
    ],
    credentials: true,
  })
);

app.use(express.json());


const MONGO_URI = process.env.MONGO_URI;


if (!MONGO_URI) {
  console.error('MONGO_URI is missing from your .env file.');
}


mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((error) => {
    console.error('MongoDB connection failed');
    console.error(error.message);


    if (error.message.includes('bad auth')) {
      console.error('Check your MongoDB username and password.');
    }


    if (
      error.message.includes('querySrv') ||
      error.message.includes('ENOTFOUND') ||
      error.message.includes('ETIMEDOUT')
    ) {
      console.error(
        'Check your MongoDB Atlas Network Access settings and connection string.'
      );
    }
  });


app.get('/', (req, res) => {
  res.send('Hanzi backend is running');
});


app.get('/api/test-db', (req, res) => {
  if (mongoose.connection.readyState === 1) {
    return res.json({
      message: 'MongoDB connected!',
      state: mongoose.connection.readyState,
    });
  }


  return res.status(500).json({
    message: 'MongoDB not connected',
    state: mongoose.connection.readyState,
  });
});


app.use('/api/reservations', reservationsRoutes);
app.use('/api/admin', adminRoutes);


const PORT = process.env.PORT || 5001;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});