
const { DataTypes } = require('sequelize');

const { sequelize } = require('../conexion/db');


const Usuario = sequelize.define('Usuario', {

    idUsuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING
    },

    apellido: {
        type: DataTypes.STRING
    },

    email: {
        type: DataTypes.STRING
    },

    contrasena: {
        type: DataTypes.STRING,
        field: 'contraseña'
    },

    fechaRegistro: {
        type: DataTypes.DATE
    },

    estadoCuenta: {
        type: DataTypes.STRING
    },

    idRol: {
        type: DataTypes.INTEGER
    }

}, {
    tableName: 'usuario',
    timestamps: false
});


Usuario.associate = function(modelos) {

    Usuario.belongsTo(modelos.Rol, {
        foreignKey: 'idRol'
    });

};


module.exports = Usuario;
