const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pedido = sequelize.define('Pedido', {
  // El pedido no tiene un identificador natural que el cliente provea (a diferencia
  // de producto/codigo y cliente/documento), así que usa un id autogenerado.
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  producto_codigo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cliente_documento: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  estado: {
    type: DataTypes.STRING,
    defaultValue: 'pendiente',
  },
}, {
  tableName: 'pedidos',
  timestamps: true,
});

module.exports = Pedido;
