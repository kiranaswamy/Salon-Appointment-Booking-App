const express = require('express');
const route = express.Router();
const salonController = require('../controller/saloneController');

route.post('/', salonController.addSalon);
route.get('/', salonController.getAllSalons);
route.get('/:id', salonController.getSalonById);
route.put('/:id', salonController.updateSalon);
route.delete('/:id', salonController.deleteSalon);

module.exports = route;
