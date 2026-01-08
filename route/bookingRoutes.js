const express = require('express');
const route = express.Router();
const bookingController = require('../controller/bookingController');

route.post('/', bookingController.addBooking);
route.get('/', bookingController.getAllBookings);
route.get('/booked-slots', bookingController.getBookedSlots);
route.get('/:id', bookingController.getBookingById);
route.put('/:id', bookingController.updateBooking);
route.delete('/:id', bookingController.deleteBooking);



module.exports = route;
