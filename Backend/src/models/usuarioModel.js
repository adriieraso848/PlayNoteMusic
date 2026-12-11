
const { DataTypes } = require("sequelize");
const { sequelize } = require("../conexion/db");
const Rol = require("./rolModel");

const Usuario = sequelize.define(
    "Usuario",
    {
        idUsuario: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        apellido: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        contraseña: {
            type: DataTypes.STRING,
            allowNull: false
        },
        fechaRegistro: {
            type: DataTypes.DATE
        },
        rol: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        estadoCuenta: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: "usuarios",
        timestamps: false
    }
);

// Relación entre usuario y rol
Usuario.belongsTo(Rol, {
    foreignKey: "idRol",
    as: "rolUsuario"
});

Rol.hasMany(Usuario, {
    foreignKey: "idRol",
    as: "usuarios"
});

module.exports = Usuario;
