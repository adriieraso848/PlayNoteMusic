const { DataTypes } = require('sequelize');
const { sequelize } = require('../conexion/db');


const Rol = sequelize.define('Rol', {

    idRol: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombreRol: {
        type: DataTypes.STRING
    },

    descripcion: {
        type: DataTypes.STRING
    },

    fechaCreacion: {
        type: DataTypes.DATE
    }

}, {
    tableName: 'rol',
    timestamps: false
});


Rol.associate = function(modelos) {

    Rol.hasMany(modelos.Usuario, {
        foreignKey: 'idRol'
    });

};


module.exports = Rol;
