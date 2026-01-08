// const User = require('./userModel');
// const Salon = require('./salonModel');
// const Service = require('./serviseModel');
// const Booking = require('./bookingModel');

// User.hasMany(Booking,);
// Booking.belongsTo(User);

// Salon.hasMany(Service);
// Service.belongsTo(Salon);

// Salon.hasMany(Booking);
// Booking.belongsTo(Salon);

// Service.hasMany(Booking);
// Booking.belongsTo(Service);



// module.exports = { User,Booking,Salon,Service};


const User = require('./userModel');
const Salon = require('./salonModel');
const Service = require('./serviseModel');
const Booking = require('./bookingModel');

// User ↔ Booking
User.hasMany(Booking, { foreignKey: 'userId' });   // explicitly define FK
Booking.belongsTo(User, { foreignKey: 'userId' });

// Salon ↔ Service
Salon.hasMany(Service, { foreignKey: 'salonId' });
Service.belongsTo(Salon, { foreignKey: 'salonId' });

// Salon ↔ Booking
Salon.hasMany(Booking, { foreignKey: 'salonId' });
Booking.belongsTo(Salon, { foreignKey: 'salonId' });

// Service ↔ Booking
Service.hasMany(Booking, { foreignKey: 'serviceId' });
Booking.belongsTo(Service, { foreignKey: 'serviceId' });

module.exports = { User, Booking, Salon, Service };
