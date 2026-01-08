const { DataTypes } = require('sequelize');
const sequelize = require('../util/db-connection');

const Salon = sequelize.define('Salon', {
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
  ownerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false
  },
  services: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Salon;
