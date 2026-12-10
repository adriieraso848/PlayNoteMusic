const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Perfil = sequelize.define('Perfil', {
  IdPerfil: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  IdUsuario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  telefono: {
    type: DataTypes.STRING
  },
  foto: {
    type: DataTypes.STRING
  },
  descripcion: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'perfil',
  timestamps: false
});

module.exports = Perfil