const { DataTypes } = require('sequelize');
const sequelize = require('../util/db-connection');

const Service = sequelize.define('Service', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER, // minutes
    allowNull: false
  },
  salonId: {
  type: DataTypes.INTEGER,
  allowNull: false
  },
});

module.exports = Service;
