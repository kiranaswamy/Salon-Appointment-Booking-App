const express = require("express");
const route = express.Router();

const authMiddleware = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const { getAllBookingsForAdmin } = require("../controller/bookingController");

route.get("/bookings", authMiddleware, isAdmin, getAllBookingsForAdmin);

module.exports = route;
