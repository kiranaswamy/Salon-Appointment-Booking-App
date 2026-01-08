const Booking = require('../model/bookingModel');
const Salon = require('../model/salonModel');
const  Service = require('../model/serviseModel');
const User = require('../model/userModel');
const sendEmail = require('../util/sendEmail');

// CREATE
const addBooking = async (req, res) => {
  try {
    const { userId, salonId, serviceId, date, time, status } = req.body;

    const booking = await Booking.create({
      userId,
      salonId,
      serviceId,
      date,
      time,
      status
    });

     const user = await User.findByPk(userId);
    const salon = await Salon.findByPk(salonId);

    if (user && salon) {
      // 3️⃣ Send email (async, won't block response)
      sendEmail(user.email, user.name, salon.name, date, time);
    }

    res.status(201).json({
      // message: 'Booking created successfully',
      success: true,
      booking
    });
  } catch (error) {
    res.status(500).json('Unable to create booking');
  }
};

// READ ALL
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
    { model: Salon, attributes: ['name'] },
    { model: Service, attributes: ['name'] }
  ]
    });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json('Unable to get bookings');
  }
};

// READ ONE
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json('Booking not found');
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json('Unable to get booking');
  }
};

// UPDATE
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, salonId, serviceId, date, time, status } = req.body;

    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json('Booking not found');
    }

    booking.userId = userId ?? booking.userId;
    booking.salonId = salonId ?? booking.salonId;
    booking.serviceId = serviceId ?? booking.serviceId;
    booking.date = date ?? booking.date;
    booking.time = time ?? booking.time;
    booking.status = status ?? booking.status;

    await booking.save();

    res.status(200).json({
      message: 'Booking updated successfully',
      booking
    });
  } catch (error) {
    res.status(500).json('Unable to update booking');
  }
};

// DELETE
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Booking.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json('Booking not found');
    }

    res.status(200).json('Booking deleted successfully');
  } catch (error) {
    res.status(500).json('Unable to delete booking');
  }
};
// bookingController.js
const getBookedSlots = async (req, res) => {
  try {
    const { salonId } = req.query;

    const bookings = await Booking.findAll({
      where: {
        salonId,
        status: "confirmed"
      },
      attributes: ["date", "time"]
    });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch slots" });
  }
};
const getAllBookingsForAdmin = async (req, res) => {
  const bookings = await Booking.findAll({
    include: [
      { model: User, attributes: ["name", "email"] },
      { model: Salon, attributes: ["name"] },
      { model: Service, attributes: ["name"] }
    ],
      order: [["date", "ASC"], ["time", "ASC"]]
  });

  res.json(bookings);
};

// module.exports = { getBookedSlots };

module.exports = {
  addBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
  getBookedSlots,
  getAllBookingsForAdmin
};
