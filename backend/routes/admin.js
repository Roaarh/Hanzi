const express = require('express');

const Reservation = require('../models/Reservation');

const router = express.Router();


// Dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalReservations = await Reservation.countDocuments({});

    res.json({
      totalReservations
    });
  } catch (err) {
    console.error('Stats error:', err);
    return res.status(500).json({
      message: 'Database error'
    });
  }
});


// Reservations list with pagination
router.get('/reservations', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;


  try {
    const [reservations, total] = await Promise.all([
      Reservation.find({})
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limit),
      Reservation.countDocuments({})
    ]);


    res.json({
      reservations: reservations.map((reservation) => ({
        id: reservation._id.toString(),
        name: reservation.name,
        phone: reservation.phone,
        reservation_date: reservation.reservation_date,
        reservation_time: reservation.reservation_time,
        guests: reservation.guests,
        created_at: reservation.created_at
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    console.error('Reservations error:', err);
    return res.status(500).json({
      message: 'Database error'
    });
  }
});


// Delete reservation
router.delete('/reservations/:id', async (req, res) => {
  const reservationId = req.params.id;


  try {
    const deleted = await Reservation.findByIdAndDelete(reservationId);


    if (!deleted) {
      return res.status(404).json({
        message: 'Reservation not found'
      });
    }


    res.json({
      message: 'Reservation cancelled successfully'
    });
  } catch (err) {
    console.error('Delete reservation error:', err);
    return res.status(500).json({
      message: 'Database error'
    });
  }
});


module.exports = router;