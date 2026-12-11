const { DataTypes } = require("sequelize");
const { sequelize } = require("../conexion/db");

const Rol = sequelize.define(
    "Rol",
    {
        idRol: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreRol: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true
        },
        descripcion: {
            type: DataTypes.STRING(255)
        },
        fechaCreacion: {
            type: DataTypes.DATE
        }
    },
    {
        tableName: "rol",
        timestamps: false
    }
);

module.exports = Rol;