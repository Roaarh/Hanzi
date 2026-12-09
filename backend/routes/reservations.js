const express = require('express');

const Reservation = require('../models/Reservation');

const router = express.Router();


// Create reservation — guests can reserve without login
router.post('/', async (req, res) => {
  try {
    const {
      name,
      phone,
      reservation_date,
      reservation_time,
      guests
    } = req.body;


    if (!name || !phone || !reservation_date || !reservation_time || !guests) {
      return res.status(400).json({
        message: 'All fields are required'
      });
    }


    const reservation = new Reservation({
      name,
      phone,
      reservation_date: new Date(reservation_date),
      reservation_time,
      guests: parseInt(guests, 10)
    });


    const saved = await reservation.save();


    console.log(`✅ New reservation ${saved._id} by guest`);


    res.status(201).json({
      message: 'Reservation created successfully!',
      reservationId: saved._id,
      reservation_date: saved.reservation_date,
      reservation_time: saved.reservation_time
    });
  } catch (err) {
    console.error('Reservation create error:', err.message);

    res.status(500).json({
      message: 'Reservation failed. Please try again.'
    });
  }
});


// Get all reservations — for admin use
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation
      .find()
      .sort({ created_at: -1 });


    res.json(reservations);
  } catch (err) {
    console.error('Reservations fetch error:', err.message);

    res.status(500).json({
      message: 'Failed to load reservations'
    });
  }
});


module.exports = router;