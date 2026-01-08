const express = require('express');
const route = express.Router();
const serviceController = require('../controller/serviceController');

route.post('/', serviceController.addService);
route.get('/', serviceController.getAllServices);
route.get('/:id', serviceController.getServiceById);
route.put('/:id', serviceController.updateService);
route.delete('/:id', serviceController.deleteService);

module.exports = route;
