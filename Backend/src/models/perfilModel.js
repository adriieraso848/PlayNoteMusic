const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')
const Usuario = require('./usuarioModel')

let Perfil = sequelize.define('Perfil', {
  idPerfil: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  idUsuario: {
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
})

Usuario.hasOne(Perfil, { foreignKey: 'idUsuario' })
Perfil.belongsTo(Usuario, { foreignKey: 'idUsuario' })

module.exports = Perfil