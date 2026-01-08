const Service = require('../model/serviseModel');

// CREATE
const addService = async (req, res) => {
  try {
    const { salonId, name, price, duration } = req.body;

    const service = await Service.create({
      salonId,
      name,
      price,
      duration
    });

    res.status(201).json({
      message: 'Service added successfully',
      service
    });
  } catch (error) {
    res.status(500).json('Unable to add service');
  }
};

// READ ALL
const getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll();
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json('Unable to get services');
  }
};

// READ ONE
const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);
    if (!service) {
      return res.status(404).json('Service not found');
    }

    res.status(200).json(service);
  } catch (error) {
    res.status(500).json('Unable to get service');
  }
};

// UPDATE
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, duration } = req.body;

    const service = await Service.findByPk(id);
    if (!service) {
      return res.status(404).json('Service not found');
    }

    service.name = name ?? service.name;
    service.price = price ?? service.price;
    service.duration = duration ?? service.duration;

    await service.save();

    res.status(200).json({
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    res.status(500).json('Unable to update service');
  }
};

// DELETE
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Service.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json('Service not found');
    }

    res.status(200).json('Service deleted successfully');
  } catch (error) {
    res.status(500).json('Unable to delete service');
  }
};

module.exports = {
  addService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService
};
