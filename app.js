const express = require('express');
const app = express();
const db = require('./util/db-connection');
const path = require('path');

const userRoute = require('./route/userRoutes');
const serviceRoute = require('./route/serviceRoutes');
const salonRoute = require('./route/salonRoutes');
const bookingRoute = require('./route/bookingRoutes');
const adminRoutes = require("./route/adminRoutes");
const authMiddleware = require("./middleware/auth");
const isAdmin = require("./middleware/isAdmin");



require('./model/associations');
require('dotenv').config();  


app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use(express.static(path.join(__dirname, 'frontend')));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'signup.html'));
});

// API routes
app.use("/api/admin", authMiddleware, isAdmin, adminRoutes);
app.use('/api/user', userRoute);
app.use('/api/service', serviceRoute);
app.use('/api/salon', salonRoute);
app.use('/api/booking', bookingRoute);



db.sync({ force: true }).then(() => {
    app.listen(3000, () => {
        console.log('Server running on http://localhost:3000');
    });
}).catch(err => console.log(err));
