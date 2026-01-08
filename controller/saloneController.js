const Salon = require('../model/salonModel');

// CREATE
const addSalon = async (req, res) => {
  try {
    const { name, ownerId, location, services } = req.body;

    const salon = await Salon.create({
      name,
      ownerId,
      location,
      services
    });

    res.status(201).json({
      message: 'Salon added successfully',
      salon
    });
  } catch (error) {
    res.status(500).json('Unable to add salon');
  }
};

// READ ALL
const getAllSalons = async (req, res) => {
  try {
    const salons = await Salon.findAll();
    res.status(200).json(salons);
  } catch (error) {
    res.status(500).json('Unable to get salons');
  }
};

// READ ONE
const getSalonById = async (req, res) => {
  try {
    const { id } = req.params;
    const salon = await Salon.findByPk(id);

    if (!salon) {
      return res.status(404).json('Salon not found');
    }

    res.status(200).json(salon);
  } catch (error) {
    res.status(500).json('Unable to get salon');
  }
};

// UPDATE
const updateSalon = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, ownerId, location, services } = req.body;

    const salon = await Salon.findByPk(id);
    if (!salon) {
      return res.status(404).json('Salon not found');
    }

    salon.name = name ?? salon.name;
    salon.ownerId = ownerId ?? salon.ownerId;
    salon.location = location ?? salon.location;
    salon.services = services ?? salon.services;

    await salon.save();

    res.status(200).json({
      message: 'Salon updated successfully',
      salon
    });
  } catch (error) {
    res.status(500).json('Unable to update salon');
  }
};

// DELETE
const deleteSalon = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Salon.destroy({ where: { id } });
    if (!deleted) {
      return res.status(404).json('Salon not found');
    }

    res.status(200).json('Salon deleted successfully');
  } catch (error) {
    res.status(500).json('Unable to delete salon');
  }
};

module.exports = {
  addSalon,
  getAllSalons,
  getSalonById,
  updateSalon,
  deleteSalon
};
